package com.vaishnavi.academy.service;

import com.vaishnavi.academy.model.Enquiry;
import com.vaishnavi.academy.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EnquiryService {

    private final EnquiryRepository repository;

    public Enquiry submitEnquiry(Enquiry enquiry) {
        enquiry.setCreatedAt(LocalDateTime.now());
        enquiry.setStatus("pending");
        return repository.save(enquiry);
    }

    public List<Enquiry> getAllEnquiries() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public List<Enquiry> getEnquiriesByStatus(String status) {
        return repository.findByStatus(status);
    }
}
