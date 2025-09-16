package in.eliakoussa.authify.controller;


import in.eliakoussa.authify.io.ProfileRequest;
import in.eliakoussa.authify.io.ProfileResponse;
import in.eliakoussa.authify.service.EmailService;
import in.eliakoussa.authify.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.CurrentSecurityContext;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController

@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final EmailService emailService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ProfileResponse register(@Valid  @RequestBody ProfileRequest request){
        ProfileResponse response =profileService.createdProfile(request);
        emailService.sendWelcomeEmail(response.getEmail(),response.getName());
        return response;
    }
    @GetMapping("/test")
    public ProfileResponse test(@CurrentSecurityContext(expression = "authentication?.name")String email){
        return profileService.getProfile(email);
    }

    @PostMapping("/send-otp")
    public void sendVerifyOtp(@CurrentSecurityContext(expression = "authentication?.name")String email){
        try{
            profileService.sentOtp(email);
        }catch (Exception e){
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,e.getMessage());
        }
    }
}
