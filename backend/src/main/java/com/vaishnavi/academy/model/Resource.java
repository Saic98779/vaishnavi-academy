package com.vaishnavi.academy.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "resources")
public class Resource {

    @Id
    private String id;

    private String title;
    private String description;
    private String type;
    private String category;
    private String icon;
    private String url;
    private boolean free;
    private LocalDateTime createdAt;
}
