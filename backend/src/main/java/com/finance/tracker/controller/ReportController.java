package com.finance.tracker.controller;

import com.finance.tracker.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/monthly")
    public ResponseEntity<Map<String, Object>> getMonthlyReport(Authentication authentication) {
        return ResponseEntity.ok(reportService.getMonthlyReport(authentication.getName()));
    }
}
