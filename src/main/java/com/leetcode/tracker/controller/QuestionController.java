package com.leetcode.tracker.controller;

import com.leetcode.tracker.dto.QuestionDto;
import com.leetcode.tracker.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping
    public ResponseEntity<QuestionDto> addQuestion(
            @Valid @RequestBody QuestionDto questionDto,
            @AuthenticationPrincipal UserDetails userDetails) {

        QuestionDto savedQuestion = questionService.addQuestion(
                questionDto,
                userDetails.getUsername()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedQuestion);
    }

    @GetMapping
    public ResponseEntity<List<QuestionDto>> getAllQuestions(
            @AuthenticationPrincipal UserDetails userDetails){
        List<QuestionDto> questions =
                questionService.getAllQuestions(userDetails.getUsername());
        return ResponseEntity.ok(questions);
    }

    @DeleteMapping("/{title}")
    public ResponseEntity<Void> deleteQuestion(
            @PathVariable String title,
            @AuthenticationPrincipal UserDetails userDetails) {

        questionService.deleteQuestion(title, userDetails);

        return ResponseEntity.noContent().build();
    }

    @PatchMapping
    public ResponseEntity<QuestionDto> updateNotes(
            @RequestBody QuestionDto questionDto,
            @AuthenticationPrincipal UserDetails userDetails
    ){
        questionService.updateNotes(questionDto, userDetails);
        return ResponseEntity.ok(questionDto);
    }
    @GetMapping("/{difficulty}")
    public ResponseEntity<List<QuestionDto>> getQuestionsByDifficulty(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String difficulty) {
        List<QuestionDto> questions =
                questionService.getQuestionsByDifficulty(userDetails.getUsername(), difficulty);
        return ResponseEntity.ok(questions);
    }
}
