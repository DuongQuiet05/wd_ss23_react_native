package com.duong.ss23_server.entity;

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
@Entity
@Table(name = "contact")
public class Contact {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Integer id;

    @Column(nullable = false, length = 255)
    String name;

    @Column(nullable = false, unique = true)
    String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    ContactTag tag;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    ContactStatus status;
}
