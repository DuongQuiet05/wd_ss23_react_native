package com.duong.ss23_server.dto.response;

import com.duong.ss23_server.enums.ContactStatus;
import com.duong.ss23_server.enums.ContactTag;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class DisplayContactDTO {
    Integer id;
    String name;
    String phone;
    ContactTag tag;
    ContactStatus status;
}
