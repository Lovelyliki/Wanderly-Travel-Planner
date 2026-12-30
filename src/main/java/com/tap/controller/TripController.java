
package com.tap.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.tap.entity.Trip;
import com.tap.service.TripService;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "*")
public class TripController {

    @Autowired
    private TripService tripService;

    // Create Trip
    @PostMapping
    public ResponseEntity<Trip> createTrip(@RequestBody Trip trip) {

        Trip savedTrip = tripService.createTrip(trip);

        return new ResponseEntity<>(savedTrip, HttpStatus.CREATED);
    }

    // Get All Trips
    @GetMapping
    public ResponseEntity<List<Trip>> getAllTrips() {

        List<Trip> trips = tripService.getAllTrips();

        return ResponseEntity.ok(trips);
    }
    @GetMapping("/{id}")
    public ResponseEntity<Trip> getTripById(@PathVariable Long id) {
        Trip trip = tripService.getTripById(id);
        if (trip != null) {
            return ResponseEntity.ok(trip);
        }
        return ResponseEntity.notFound().build();
    }
    


    // Update Trip
    @PutMapping("/{id}")
    public ResponseEntity<Trip> updateTrip(
            @PathVariable Long id,
            @RequestBody Trip trip) {

        Trip updatedTrip = tripService.updateTrip(id, trip);

        if (updatedTrip != null) {
            return ResponseEntity.ok(updatedTrip);
        }

        return ResponseEntity.notFound().build();
    }

    // Delete Trip
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTrip(@PathVariable Long id) {

        boolean deleted = tripService.deleteTrip(id);

        if (deleted) {
            return ResponseEntity.ok("Trip deleted successfully");
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Trip not found");
    }

@GetMapping("/search")
public ResponseEntity<List<Trip>> searchTrips(
        @RequestParam String destination) {

    List<Trip> trips = tripService.searchTripsByDestination(destination);

    return ResponseEntity.ok(trips);
}
@GetMapping("/filter")
public ResponseEntity<List<Trip>> filterTrips(
        @RequestParam int month,
        @RequestParam int year) {

    List<Trip> trips = tripService.filterTripsByMonthAndYear(month, year);

    return ResponseEntity.ok(trips);
}
}
