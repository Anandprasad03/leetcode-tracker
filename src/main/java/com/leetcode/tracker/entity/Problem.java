package com.leetcode.tracker.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "problems")
public class Problem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String title;

    private String difficulty;

    private String topic;

    @Column(unique = true, nullable = false)
    private String leetcodeUrl;

    @OneToMany(mappedBy = "problem")
    private List<UserQuestion> userQuestions = new ArrayList<>();


}