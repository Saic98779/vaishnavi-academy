package com.vaishnavi.academy.repository;

import com.vaishnavi.academy.model.CourseService;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseServiceRepository extends MongoRepository<CourseService, String> {
    Optional<CourseService> findBySlug(String slug);
    List<CourseService> findByCategory(String category);
    List<CourseService> findAllByOrderBySortOrderAsc();
}
