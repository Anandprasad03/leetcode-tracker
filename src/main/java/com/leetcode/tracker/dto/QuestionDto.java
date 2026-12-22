package com.leetcode.tracker.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class QuestionDto {

    private Long userQuestionId;

    @NotBlank
    private String title;

    @NotBlank
    private String difficulty;

    @NotBlank
    private String topic;

    @NotBlank
    private String leetcodeUrl;

    private String notes;
}