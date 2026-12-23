package com.vaishnavi.academy.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "stats")
public class SiteStats {

    @Id
    private String id = "main";

    private int totalStudents;
    private int totalCourses;
    private int yearsOfExpertise;
    private int successRate;
    private List<YearlyData> yearlyData;
    private List<CourseEnrollment> courseEnrollments;
}
