
package com.tap.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.tap.entity.Trip;

@Repository
public interface TripRepository extends JpaRepository<Trip, Long> {

    List<Trip> findByDestinationContainingIgnoreCase(String destination);
    // Filter trips between two dates
    List<Trip> findByStartDateBetween(LocalDate startDate, LocalDate endDate);
}
