package com.vaishnavi.academy.service;

import com.vaishnavi.academy.model.CourseService;
import com.vaishnavi.academy.repository.CourseServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CourseServiceService {

    private final CourseServiceRepository repository;

    public List<CourseService> getAllServices() {
        return repository.findAllByOrderBySortOrderAsc();
    }

    public Optional<CourseService> getServiceBySlug(String slug) {
        return repository.findBySlug(slug);
    }

    public List<CourseService> getServicesByCategory(String category) {
        return repository.findByCategory(category);
    }
}
