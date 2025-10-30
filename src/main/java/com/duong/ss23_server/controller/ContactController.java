package com.duong.ss23_server.controller;

import com.duong.ss23_server.dto.request.CreateContactDTO;
import com.duong.ss23_server.dto.request.UpdateContactDTO;
import com.duong.ss23_server.dto.response.ApiResponse;
import com.duong.ss23_server.dto.response.DisplayContactDTO;
import com.duong.ss23_server.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/api/v1/contacts", produces = MediaType.APPLICATION_JSON_VALUE)
@Tag(name = "Contacts", description = "Contact management")
public class ContactController {

    private final ContactService contactService;

    @Operation(
            summary = "Thêm mới liên hệ",
            description = "POST /api/v1/contacts — Dùng cho màn hình Thêm mới."
    )
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<DisplayContactDTO>> createContact(
            @Valid @RequestBody CreateContactDTO request
    ) {
        return ResponseEntity.ok(contactService.createContact(request));
    }

    @Operation(
            summary = "Lấy danh sách liên hệ (không bị chặn)",
            description = "GET /api/v1/contacts — Dùng cho màn hình Danh bạ. Theo nghiệp vụ: chỉ trả về các contact **không** ở trạng thái BLOCKED."
    )
    @GetMapping
    public ResponseEntity<ApiResponse<List<DisplayContactDTO>>> getAllContacts() {
        return ResponseEntity.ok(contactService.getAllActiveContacts());
    }

    @Operation(
            summary = "Lấy danh sách liên hệ bị chặn",
            description = "GET /api/v1/contacts/blocked — Dùng khi cần xem tất cả contact ở trạng thái BLOCKED."
    )

    @GetMapping("/blocked")
    public ResponseEntity<ApiResponse<List<DisplayContactDTO>>> getBlockedContacts() {
        return ResponseEntity.ok(contactService.getAllBlockedContacts());
    }

    @Operation(
            summary = "Lấy chi tiết một liên hệ",
            description = "GET /api/v1/contacts/{id} — Dùng cho màn hình Chi tiết/Chỉnh sửa."
    )

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DisplayContactDTO>> getContactById(
            @Parameter(description = "ID của liên hệ") @PathVariable Integer id
    ) {
        return ResponseEntity.ok(contactService.getContactById(id));
    }

    @Operation(
            summary = "Cập nhật thông tin liên hệ",
            description = "PUT /api/v1/contacts/{id} — Dùng cho màn hình Chỉnh sửa."
    )

    @PutMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<DisplayContactDTO>> updateContact(
            @Parameter(description = "ID của liên hệ") @PathVariable Integer id,
            @Valid @RequestBody UpdateContactDTO request
    ) {
        return ResponseEntity.ok(contactService.updateContact(id, request));
    }

    @Operation(
            summary = "Chặn/Bỏ chặn liên hệ (toggle)",
            description = "PATCH /api/v1/contacts/{id}/toggle-block — Đổi trạng thái CONNECTED ↔ BLOCKED."
    )
    @PatchMapping("/{id}/toggle-block")
    public ResponseEntity<ApiResponse<DisplayContactDTO>> toggleBlock(
            @Parameter(description = "ID của liên hệ") @PathVariable Integer id
    ) {
        return ResponseEntity.ok(contactService.toggleStatus(id));
    }

    @Operation(
            summary = "Xóa liên hệ",
            description = "DELETE /api/v1/contacts/{id} — Xóa một liên hệ theo id."
    )

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteContact(
            @Parameter(description = "ID của liên hệ") @PathVariable Integer id
    ) {
        return ResponseEntity.ok(contactService.deleteContact(id));
    }
}
