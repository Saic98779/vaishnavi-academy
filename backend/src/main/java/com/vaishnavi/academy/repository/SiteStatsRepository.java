package com.vaishnavi.academy.repository;

import com.vaishnavi.academy.model.SiteStats;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SiteStatsRepository extends MongoRepository<SiteStats, String> {
}
