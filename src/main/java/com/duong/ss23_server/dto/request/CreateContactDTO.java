package com.duong.ss23_server.dto.request;

import com.duong.ss23_server.enums.ContactStatus;
import com.duong.ss23_server.enums.ContactTag;
import com.duong.ss23_server.validate.ValidPhone;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class CreateContactDTO {
    @NotBlank(message = "Name cannot be blank!")
    String name;

    @NotBlank(message = "Phone cannot be blank!")
    @ValidPhone(message = "Phone is not valid!")
    String phone;

    @NotNull(message = "Tag cannot be blank!")
    ContactTag tag;
}
