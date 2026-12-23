package com.vaishnavi.academy.controller;

import com.vaishnavi.academy.model.Enquiry;
import com.vaishnavi.academy.service.EnquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/enquiries")
@RequiredArgsConstructor
public class EnquiryController {

    private final EnquiryService service;

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitEnquiry(@Valid @RequestBody Enquiry enquiry) {
        Enquiry saved = service.submitEnquiry(enquiry);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "Thank you! We will contact you within 24 hours.",
                "id", saved.getId()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Enquiry>> getAllEnquiries(
            @RequestParam(required = false) String status) {
        if (status != null && !status.isBlank()) {
            return ResponseEntity.ok(service.getEnquiriesByStatus(status));
        }
        return ResponseEntity.ok(service.getAllEnquiries());
    }
}
