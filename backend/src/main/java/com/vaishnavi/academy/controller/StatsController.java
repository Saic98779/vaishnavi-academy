package com.vaishnavi.academy.controller;

import com.vaishnavi.academy.model.SiteStats;
import com.vaishnavi.academy.repository.SiteStatsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final SiteStatsRepository repository;

    @GetMapping
    public ResponseEntity<SiteStats> getStats() {
        return repository.findById("main")
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
