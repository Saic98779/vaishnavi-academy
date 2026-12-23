package com.vaishnavi.academy.service;

import com.vaishnavi.academy.model.Resource;
import com.vaishnavi.academy.repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ResourceService {

    private final ResourceRepository repository;

    public List<Resource> getAllResources() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public List<Resource> getResourcesByCategory(String category) {
        return repository.findByCategory(category);
    }

    public Optional<Resource> getResourceById(String id) {
        return repository.findById(id);
    }
}
