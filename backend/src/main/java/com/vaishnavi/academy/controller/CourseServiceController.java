package com.vaishnavi.academy.controller;

import com.vaishnavi.academy.model.CourseService;
import com.vaishnavi.academy.service.CourseServiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class CourseServiceController {

    private final CourseServiceService service;

    @GetMapping
    public ResponseEntity<List<CourseService>> getAllServices(
            @RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(service.getServicesByCategory(category));
        }
        return ResponseEntity.ok(service.getAllServices());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<CourseService> getServiceBySlug(@PathVariable String slug) {
        return service.getServiceBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
