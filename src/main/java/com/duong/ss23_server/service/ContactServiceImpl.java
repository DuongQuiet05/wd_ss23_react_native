package com.duong.ss23_server.service;

import com.duong.ss23_server.dto.request.CreateContactDTO;
import com.duong.ss23_server.dto.request.UpdateContactDTO;
import com.duong.ss23_server.dto.response.ApiResponse;
import com.duong.ss23_server.dto.response.DisplayContactDTO;
import com.duong.ss23_server.entity.Contact;
import com.duong.ss23_server.enums.ContactStatus;
import com.duong.ss23_server.exception.BadRequestException;
import com.duong.ss23_server.repository.ContactRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class ContactServiceImpl implements ContactService {

    private final ContactRepo contactRepo;

    private DisplayContactDTO mapToDTO(Contact c) {
        return new DisplayContactDTO(
                c.getId(),
                c.getName(),
                c.getPhone(),
                c.getTag(),
                c.getStatus()
        );
    }

    @Override
    public ApiResponse<DisplayContactDTO> createContact(CreateContactDTO request) {
        if (contactRepo.existsByPhone(request.getPhone())) {
            throw new BadRequestException("Phone already exists!");
        }
        Contact c = new Contact();
        c.setName(request.getName());
        c.setPhone(request.getPhone());
        c.setTag(request.getTag());
        c.setStatus(ContactStatus.CONNECTED);

        contactRepo.save(c);
        return ApiResponse.success(mapToDTO(c), "Create contact successfully");
    }

    @Override
    public ApiResponse<DisplayContactDTO> updateContact(Integer id, UpdateContactDTO request) {
        Contact c = contactRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Contact not found"));

        if (contactRepo.existsByPhoneAndIdNot(request.getPhone(), id)) {
            throw new BadRequestException("Phone already exists!");
        }

        c.setName(request.getName());
        c.setPhone(request.getPhone());
        c.setTag(request.getTag());

        contactRepo.save(c);

        return ApiResponse.success(mapToDTO(c), "Update contact successfully");
    }

    @Override
    public ApiResponse<Void> deleteContact(Integer id) {
        Contact c = contactRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Contact not found"));

        contactRepo.delete(c);

        return ApiResponse.success(null, "Delete contact successfully");
    }

    @Override
    public ApiResponse<DisplayContactDTO> toggleStatus(Integer id) {
        Contact c = contactRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Contact not found"));

        if (c.getStatus() == ContactStatus.BLOCKED) {
            c.setStatus(ContactStatus.CONNECTED);
        } else {
            c.setStatus(ContactStatus.BLOCKED);
        }

        contactRepo.save(c);

        return ApiResponse.success(mapToDTO(c), "Toggle status successfully");
    }

    @Override
    public ApiResponse<DisplayContactDTO> getContactById(Integer id) {
        Contact c = contactRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Contact not found"));
        return ApiResponse.success(mapToDTO(c), "Get contact successfully");
    }

    @Override
    public ApiResponse<List<DisplayContactDTO>> getAllActiveContacts() {
        List<Contact> list = contactRepo.findAllByStatusNot(ContactStatus.BLOCKED);
        List<DisplayContactDTO> dtos = list.stream().map(this::mapToDTO).toList();
        return ApiResponse.success(dtos, "Get active contacts successfully");
    }

    @Override
    public ApiResponse<List<DisplayContactDTO>> getAllBlockedContacts() {
        List<Contact> list = contactRepo.findAllByStatus(ContactStatus.BLOCKED);
        List<DisplayContactDTO> dtos = list.stream().map(this::mapToDTO).toList();
        return ApiResponse.success(dtos, "Get blocked contacts successfully");
    }
}

