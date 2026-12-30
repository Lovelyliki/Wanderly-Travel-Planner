
package com.tap.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tap.entity.Trip;
import com.tap.repository.TripRepository;

@Service
public class TripService {

    @Autowired
    private TripRepository tripRepository;

    // Create Trip
    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    // Get All Trips
    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    // Get Trip By ID
    public Trip getTripById(Long id) {
        return tripRepository.findById(id).orElse(null);
    }

    // Update Trip
    public Trip updateTrip(Long id, Trip updatedTrip) {

        Trip existingTrip = tripRepository.findById(id).orElse(null);

        if (existingTrip != null) {

            existingTrip.setTitle(updatedTrip.getTitle());
            existingTrip.setDestination(updatedTrip.getDestination());
            existingTrip.setStartDate(updatedTrip.getStartDate());

            return tripRepository.save(existingTrip);
        }

        return null;
    }

    // Delete Trip
    public boolean deleteTrip(Long id) {

        if (tripRepository.existsById(id)) {

            tripRepository.deleteById(id);
            return true;
        }

        return false;
    }
    public List<Trip> searchTripsByDestination(String destination) {
        return tripRepository.findByDestinationContainingIgnoreCase(destination);
    }
    public List<Trip> filterTripsByMonthAndYear(int month, int year) {

        LocalDate startDate = LocalDate.of(year, month, 1);

        LocalDate endDate = startDate.withDayOfMonth(
                startDate.lengthOfMonth()
        );

        return tripRepository.findByStartDateBetween(startDate, endDate);
    }
}
