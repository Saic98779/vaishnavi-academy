package com.vaishnavi.academy.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "services")
public class CourseService {

    @Id
    private String id;

    private String name;

    @Indexed(unique = true)
    private String slug;

    private String category;
    private String description;
    private String shortDescription;
    private String icon;
    private String colorFrom;
    private String colorTo;
    private List<String> features;
    private List<String> highlights;
    private Pricing pricing;
    private String duration;
    private int sortOrder;
}
