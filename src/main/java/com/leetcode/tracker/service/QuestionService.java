package com.leetcode.tracker.service;

import com.leetcode.tracker.dto.QuestionDto;
import com.leetcode.tracker.entity.Problem;
import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.entity.UserQuestion;
import com.leetcode.tracker.exception.DuplicateResourceException;
import com.leetcode.tracker.exception.ResourceNotFoundException;
import com.leetcode.tracker.repository.QuestionRepository;
import com.leetcode.tracker.repository.UserQuestionRepository;
import com.leetcode.tracker.repository.UserRepository;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final UserQuestionRepository userQuestionRepository;
    private final UserRepository userRepository;

    public QuestionService(
            QuestionRepository questionRepository,
            UserQuestionRepository userQuestionRepository,
            UserRepository userRepository) {

        this.questionRepository = questionRepository;
        this.userQuestionRepository = userQuestionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public QuestionDto addQuestion(QuestionDto questionDto, String username) {

        // Find the logged-in user
        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        // Find existing problem or create a new one
        Problem problem = questionRepository
                .findByLeetcodeUrl(questionDto.getLeetcodeUrl())
                .orElseGet(() -> questionRepository.save(mapToProblem(questionDto)));

        // Check whether this user has already added this problem
        if (userQuestionRepository.existsByUserAndProblem(user, problem)) {
            throw new DuplicateResourceException(
                    "You have already added this question"
            );
        }

        // Create user-problem relationship
        UserQuestion userQuestion = new UserQuestion();
        userQuestion.setUser(user);
        userQuestion.setProblem(problem);
        userQuestion.setNotes(questionDto.getNotes());

        userQuestionRepository.save(userQuestion);

        return questionDto;
    }

    public List<QuestionDto> getAllQuestions(String username) {

        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        List<UserQuestion> userQuestions =
                userQuestionRepository.findAllByUser(user);

        List<QuestionDto> questionDtos = new ArrayList<>();

        for (UserQuestion userQuestion : userQuestions) {
            QuestionDto dto = mapToUQDto(userQuestion);
            questionDtos.add(dto);
        }

        return questionDtos;
    }

    public List<QuestionDto> getQuestionsByDifficulty(
            String username,
            String difficulty
    ) {

        User user = userRepository.findByUsername(username);

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        List<UserQuestion> userQuestions =
                userQuestionRepository.findAllByUserAndProblem_Difficulty(
                        user,
                        difficulty.toLowerCase()
                );

        List<QuestionDto> questionDtos = new ArrayList<>();

        for (UserQuestion userQuestion : userQuestions) {
            QuestionDto dto = mapToUQDto(userQuestion);
            questionDtos.add(dto);
        }

        return questionDtos;
    }

    @Transactional
    public void deleteQuestion(String title, UserDetails userDetails) {
        title=title.toLowerCase();

        User user = userRepository.findByUsername(
                userDetails.getUsername()
        );

        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }

        Problem problem = questionRepository.findByTitle(title)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Question not found")
                );

        if (!userQuestionRepository.existsByUserAndProblem(user, problem)) {
            throw new ResourceNotFoundException(
                    "This question is not in your solved list"
            );
        }

        userQuestionRepository.deleteByUserAndProblem(user, problem);
    }

    @Transactional
    public void updateNotes(QuestionDto questionDto, UserDetails userDetails) {
        User user = userRepository.findByUsername(userDetails.getUsername());
        if (user == null) {
            throw new ResourceNotFoundException("User not found");
        }
        String title = questionDto.getTitle();
        Problem problem = questionRepository.findByTitle(title).get();
        UserQuestion userQuestion = userQuestionRepository.findByUserAndProblem(user,problem);
        userQuestion.setNotes(questionDto.getNotes());
        userQuestionRepository.save(userQuestion);
    }


    private Problem mapToProblem(QuestionDto questionDto) {

        Problem problem = new Problem();

        problem.setTitle(questionDto.getTitle().toLowerCase());
        problem.setDifficulty(questionDto.getDifficulty().toLowerCase());
        problem.setTopic(questionDto.getTopic().toLowerCase());
        problem.setLeetcodeUrl(questionDto.getLeetcodeUrl());

        return problem;
    }

    private QuestionDto mapToDto(Problem problem) {

        QuestionDto questionDto = new QuestionDto();

        questionDto.setTitle(problem.getTitle().toLowerCase());
        questionDto.setDifficulty(problem.getDifficulty().toLowerCase());
        questionDto.setTopic(problem.getTopic().toLowerCase());
        questionDto.setLeetcodeUrl(problem.getLeetcodeUrl());

        return questionDto;
    }

    private QuestionDto mapToUQDto(UserQuestion userQuestion) {

        Problem problem = userQuestion.getProblem();

        QuestionDto questionDto = new QuestionDto();

        questionDto.setUserQuestionId(userQuestion.getId());
        questionDto.setTitle(problem.getTitle());
        questionDto.setDifficulty(problem.getDifficulty());
        questionDto.setTopic(problem.getTopic());
        questionDto.setLeetcodeUrl(problem.getLeetcodeUrl());
        questionDto.setNotes(userQuestion.getNotes());

        return questionDto;
    }
}
