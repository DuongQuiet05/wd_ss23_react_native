package com.duong.ss23_server.repository;

import com.duong.ss23_server.entity.Contact;
import com.duong.ss23_server.enums.ContactStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContactRepo extends JpaRepository<Contact,Integer> {
    boolean existsByPhone(String phone);

    boolean existsByPhoneAndIdNot(String phone, Integer id);

    List<Contact> findAllByStatus(ContactStatus status);

    List<Contact> findAllByStatusNot(ContactStatus status);
}
