package com.duong.ss23_server.dto.request;

import com.duong.ss23_server.enums.ContactStatus;
import com.duong.ss23_server.enums.ContactTag;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class ChangeContactStatusDTO {
    @NotNull(message = "Status cannot be blank!")
    ContactStatus status;
}
