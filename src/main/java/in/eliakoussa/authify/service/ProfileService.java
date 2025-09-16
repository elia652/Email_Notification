package in.eliakoussa.authify.service;

import in.eliakoussa.authify.io.ProfileRequest;
import in.eliakoussa.authify.io.ProfileResponse;

public interface ProfileService {

     ProfileResponse createdProfile(ProfileRequest request);
     ProfileResponse getProfile(String email);
     void sendResetOtp(String email);
     void resetPassword(String email,String otp,String newPassword);
     void sentOtp(String email);
     void verifyOtp(String email,String otp);
}
