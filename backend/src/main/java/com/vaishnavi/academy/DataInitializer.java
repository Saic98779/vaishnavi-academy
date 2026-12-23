package com.vaishnavi.academy;

import com.vaishnavi.academy.model.*;
import com.vaishnavi.academy.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final CourseServiceRepository serviceRepo;
    private final ResourceRepository resourceRepo;
    private final SiteStatsRepository statsRepo;

    @Override
    public void run(String... args) {
        seedServices();
        seedResources();
        seedStats();
    }

    private void seedServices() {
        if (serviceRepo.count() > 0) return;
        log.info("Seeding course services...");

        CourseService ielts = new CourseService();
        ielts.setName("IELTS Training");
        ielts.setSlug("ielts-training");
        ielts.setCategory("English Proficiency");
        ielts.setShortDescription("Master IELTS for Australian university admission and PR migration.");
        ielts.setDescription("Comprehensive IELTS preparation covering all four skills — Listening, Reading, Writing, and Speaking. Our expert trainer provides personalized feedback and proven band-score strategies to help you achieve 7+ in every module. Ideal for students and professionals targeting Australian PR or higher education.");
        ielts.setIcon("BookOpen");
        ielts.setColorFrom("#1e3a8a");
        ielts.setColorTo("#3b82f6");
        ielts.setFeatures(List.of("Listening Techniques", "Reading Strategies", "Writing Task 1 & 2", "Speaking Fluency", "Mock Tests", "Free Study Material"));
        ielts.setHighlights(List.of("Target Band 7+", "8-Week Program", "Google Meet Classes", "Flexible Timing"));
        ielts.setPricing(new Pricing(15000, 8000));
        ielts.setDuration("8 Weeks");
        ielts.setSortOrder(1);

        CourseService pte = new CourseService();
        pte.setName("PTE Academic");
        pte.setSlug("pte-training");
        pte.setCategory("English Proficiency");
        pte.setShortDescription("Score 65+ in PTE Academic with AI-scoring techniques and expert coaching.");
        pte.setDescription("Specialized PTE Academic preparation focused on computer-based test strategies. Learn AI-scoring patterns for Speaking, Writing, Reading, and Listening. Our data-driven approach ensures rapid, measurable score improvement with comprehensive practice tests and real-time feedback.");
        pte.setIcon("Target");
        pte.setColorFrom("#6d28d9");
        pte.setColorTo("#8b5cf6");
        pte.setFeatures(List.of("Speaking & Writing", "Reading & Listening", "AI Scoring Patterns", "Timed Practice Tests", "Error Analysis", "Time Management"));
        pte.setHighlights(List.of("Target 65+ Score", "6-Week Program", "AI-Focused Approach", "Score Analysis"));
        pte.setPricing(new Pricing(14000, 7500));
        pte.setDuration("6 Weeks");
        pte.setSortOrder(2);

        CourseService celpip = new CourseService();
        celpip.setName("CELPIP Training");
        celpip.setSlug("celpip-training");
        celpip.setCategory("English Proficiency");
        celpip.setShortDescription("Ace CELPIP General for Canadian PR and citizenship applications.");
        celpip.setDescription("CELPIP-focused training for Canadian Permanent Residency and citizenship. Master the unique format of Canada's preferred English test with comprehensive practice, Canadian context tips, and expert guidance on all four components.");
        celpip.setIcon("Award");
        celpip.setColorFrom("#0f766e");
        celpip.setColorTo("#14b8a6");
        celpip.setFeatures(List.of("Listening Comprehension", "Reading for Information", "Writing Emails & Surveys", "Speaking Practice", "CLB-Level Strategies", "Free Materials"));
        celpip.setHighlights(List.of("CLB 7+ Achievement", "8-Week Program", "Canada PR Focus", "Expert Guidance"));
        celpip.setPricing(new Pricing(16000, 9000));
        celpip.setDuration("8 Weeks");
        celpip.setSortOrder(3);

        CourseService naatiHindi = new CourseService();
        naatiHindi.setName("NAATI CCL Hindi");
        naatiHindi.setSlug("naati-ccl-hindi");
        naatiHindi.setCategory("NAATI CCL");
        naatiHindi.setShortDescription("11.5 years of NAATI Hindi expertise — Australia's most experienced trainer.");
        naatiHindi.setDescription("The most comprehensive NAATI CCL Hindi preparation available. With 11.5 years of specialized NAATI Hindi teaching experience, our trainer has an unmatched understanding of test requirements, common pitfalls, and guaranteed passing strategies. Earn 5 crucial PR points for your Australian immigration journey.");
        naatiHindi.setIcon("Languages");
        naatiHindi.setColorFrom("#991b1b");
        naatiHindi.setColorTo("#ef4444");
        naatiHindi.setFeatures(List.of("Dialogue Practice", "Vocabulary Building", "Translation Techniques", "CCL Test Strategies", "Medical & Legal Terms", "Exam Simulation"));
        naatiHindi.setHighlights(List.of("11.5 Yrs NAATI Hindi", "5 PR Points Earned", "10-Week Program", "Highest Pass Rate"));
        naatiHindi.setPricing(new Pricing(18000, 10000));
        naatiHindi.setDuration("10 Weeks");
        naatiHindi.setSortOrder(4);

        CourseService naatiTelugu = new CourseService();
        naatiTelugu.setName("NAATI CCL Telugu");
        naatiTelugu.setSlug("naati-ccl-telugu");
        naatiTelugu.setCategory("NAATI CCL");
        naatiTelugu.setShortDescription("6 years of NAATI Telugu expertise — gain 5 vital PR immigration points.");
        naatiTelugu.setDescription("Expert NAATI CCL Telugu preparation with 6 years of specialized teaching experience. Gain the vital 5 PR points for your Australian Permanent Residency through our structured, proven program covering all CCL dialogue categories.");
        naatiTelugu.setIcon("Star");
        naatiTelugu.setColorFrom("#92400e");
        naatiTelugu.setColorTo("#f59e0b");
        naatiTelugu.setFeatures(List.of("Telugu-English Dialogues", "Terminology Training", "Medical & Legal Vocabulary", "CCL Strategies", "Mock CCL Tests", "Exam Preparation"));
        naatiTelugu.setHighlights(List.of("6 Yrs Telugu NAATI", "5 PR Points Earned", "10-Week Program", "Expert Trainer"));
        naatiTelugu.setPricing(new Pricing(18000, 10000));
        naatiTelugu.setDuration("10 Weeks");
        naatiTelugu.setSortOrder(5);

        CourseService spokenHindi = new CourseService();
        spokenHindi.setName("Spoken Hindi");
        spokenHindi.setSlug("spoken-hindi");
        spokenHindi.setCategory("Language Learning");
        spokenHindi.setShortDescription("Learn Hindi confidently with a native speaker — 23 years of teaching expertise.");
        spokenHindi.setDescription("Learn Spoken Hindi confidently from the comfort of your home through Google Meet with an experienced native Hindi speaker. With 23 years of Hindi teaching experience, our trainer ensures rapid, natural language acquisition for all proficiency levels — beginner to advanced.");
        spokenHindi.setIcon("MessageCircle");
        spokenHindi.setColorFrom("#1e1b4b");
        spokenHindi.setColorTo("#4f46e5");
        spokenHindi.setFeatures(List.of("Spoken Hindi", "Hindi Grammar", "Hindi Vocabulary", "Sentence Structure", "Daily-Use Hindi", "Hindi Conversations"));
        spokenHindi.setHighlights(List.of("23 Yrs Experience", "All Skill Levels", "Native Speaker", "Flexible Schedule"));
        spokenHindi.setPricing(new Pricing(12000, 6000));
        spokenHindi.setDuration("12 Weeks");
        spokenHindi.setSortOrder(6);

        serviceRepo.saveAll(List.of(ielts, pte, celpip, naatiHindi, naatiTelugu, spokenHindi));
        log.info("Seeded {} services", 6);
    }

    private void seedResources() {
        if (resourceRepo.count() > 0) return;
        log.info("Seeding resources...");

        LocalDateTime now = LocalDateTime.now();

        Resource r1 = new Resource();
        r1.setTitle("IELTS Writing Band 7+ Guide");
        r1.setDescription("Essential tips and templates for IELTS Writing Task 1 and Task 2 to achieve Band 7 or higher.");
        r1.setType("Guide");
        r1.setCategory("IELTS");
        r1.setIcon("FileText");
        r1.setUrl("#");
        r1.setFree(true);
        r1.setCreatedAt(now.minusDays(1));

        Resource r2 = new Resource();
        r2.setTitle("NAATI CCL Common Vocabulary List");
        r2.setDescription("500+ essential Hindi and Telugu vocabulary words frequently tested in NAATI CCL examinations.");
        r2.setType("Vocabulary");
        r2.setCategory("NAATI");
        r2.setIcon("BookOpen");
        r2.setUrl("#");
        r2.setFree(true);
        r2.setCreatedAt(now.minusDays(2));

        Resource r3 = new Resource();
        r3.setTitle("PTE Speaking Strategies");
        r3.setDescription("Proven strategies for PTE Read Aloud, Repeat Sentence, and Describe Image tasks to maximise AI scores.");
        r3.setType("Strategy Guide");
        r3.setCategory("PTE");
        r3.setIcon("Mic");
        r3.setUrl("#");
        r3.setFree(true);
        r3.setCreatedAt(now.minusDays(3));

        Resource r4 = new Resource();
        r4.setTitle("CELPIP Canada Context Tips");
        r4.setDescription("Understanding Canadian culture and context is key to CELPIP success. Essential contextual knowledge guide.");
        r4.setType("Tips");
        r4.setCategory("CELPIP");
        r4.setIcon("MapPin");
        r4.setUrl("#");
        r4.setFree(true);
        r4.setCreatedAt(now.minusDays(4));

        Resource r5 = new Resource();
        r5.setTitle("NAATI Practice Dialogues Pack");
        r5.setDescription("15 sample NAATI CCL practice dialogues across medical, legal, and community categories.");
        r5.setType("Practice");
        r5.setCategory("NAATI");
        r5.setIcon("Users");
        r5.setUrl("#");
        r5.setFree(false);
        r5.setCreatedAt(now.minusDays(5));

        Resource r6 = new Resource();
        r6.setTitle("IELTS Reading Skimming & Scanning");
        r6.setDescription("Master the two most powerful IELTS Reading techniques to save time and boost accuracy.");
        r6.setType("Technique");
        r6.setCategory("IELTS");
        r6.setIcon("Search");
        r6.setUrl("#");
        r6.setFree(true);
        r6.setCreatedAt(now.minusDays(6));

        Resource r7 = new Resource();
        r7.setTitle("Spoken Hindi Beginner Phrases");
        r7.setDescription("100 essential daily-use Hindi phrases for complete beginners — with pronunciation guide.");
        r7.setType("Phrasebook");
        r7.setCategory("Spoken Hindi");
        r7.setIcon("MessageCircle");
        r7.setUrl("#");
        r7.setFree(true);
        r7.setCreatedAt(now.minusDays(7));

        Resource r8 = new Resource();
        r8.setTitle("Australia PR Points Calculator Guide");
        r8.setDescription("Understand how NAATI CCL adds 5 points to your EOI and how to maximise your total PR points.");
        r8.setType("Guide");
        r8.setCategory("NAATI");
        r8.setIcon("Calculator");
        r8.setUrl("#");
        r8.setFree(true);
        r8.setCreatedAt(now.minusDays(8));

        resourceRepo.saveAll(List.of(r1, r2, r3, r4, r5, r6, r7, r8));
        log.info("Seeded {} resources", 8);
    }

    private void seedStats() {
        if (statsRepo.existsById("main")) return;
        log.info("Seeding site stats...");

        SiteStats stats = new SiteStats();
        stats.setId("main");
        stats.setTotalStudents(500);
        stats.setTotalCourses(6);
        stats.setYearsOfExpertise(23);
        stats.setSuccessRate(95);

        stats.setYearlyData(List.of(
                new YearlyData(2019, 42),
                new YearlyData(2020, 61),
                new YearlyData(2021, 88),
                new YearlyData(2022, 115),
                new YearlyData(2023, 142),
                new YearlyData(2024, 168)
        ));

        stats.setCourseEnrollments(List.of(
                new CourseEnrollment("IELTS", 185, "#3b82f6"),
                new CourseEnrollment("PTE", 118, "#8b5cf6"),
                new CourseEnrollment("CELPIP", 72, "#14b8a6"),
                new CourseEnrollment("NAATI Hindi", 148, "#ef4444"),
                new CourseEnrollment("NAATI Telugu", 92, "#f59e0b"),
                new CourseEnrollment("Spoken Hindi", 65, "#4f46e5")
        ));

        statsRepo.save(stats);
        log.info("Seeded site stats");
    }
}
