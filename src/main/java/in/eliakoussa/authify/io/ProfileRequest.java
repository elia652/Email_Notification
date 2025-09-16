package in.eliakoussa.authify.io;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProfileRequest {

    @NotNull(message = "email should not be empty")
    @Email(message = "enter valid email address")
    private String email;
    @NotBlank(message = "name shouldn't be empty")
    private String name;
    @Size(min = 6,message = "password should be at leat 6 charachters")
    private String password;
}
