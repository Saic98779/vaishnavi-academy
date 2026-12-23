package com.vaishnavi.academy.repository;

import com.vaishnavi.academy.model.Enquiry;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnquiryRepository extends MongoRepository<Enquiry, String> {
    List<Enquiry> findAllByOrderByCreatedAtDesc();
    List<Enquiry> findByStatus(String status);
}
