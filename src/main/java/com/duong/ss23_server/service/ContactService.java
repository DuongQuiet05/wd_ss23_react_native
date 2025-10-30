package com.duong.ss23_server.service;

import com.duong.ss23_server.dto.request.CreateContactDTO;
import com.duong.ss23_server.dto.request.UpdateContactDTO;
import com.duong.ss23_server.dto.response.ApiResponse;
import com.duong.ss23_server.dto.response.DisplayContactDTO;

import java.util.List;

public interface ContactService {

    ApiResponse<DisplayContactDTO> createContact(CreateContactDTO request);

    ApiResponse<DisplayContactDTO> updateContact(Integer id, UpdateContactDTO request);

    ApiResponse<Void> deleteContact(Integer id);

    ApiResponse<DisplayContactDTO> toggleStatus(Integer id);

    ApiResponse<DisplayContactDTO> getContactById(Integer id);

    ApiResponse<List<DisplayContactDTO>> getAllActiveContacts();

    ApiResponse<List<DisplayContactDTO>> getAllBlockedContacts();
}
