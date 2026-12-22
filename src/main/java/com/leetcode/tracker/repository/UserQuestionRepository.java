
package com.leetcode.tracker.repository;

import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.entity.Problem;
import com.leetcode.tracker.entity.UserQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserQuestionRepository
        extends JpaRepository<UserQuestion, Long> {

    boolean existsByUserAndProblem(User user, Problem problem);

    List<UserQuestion> findAllByUser(User user);

    List<UserQuestion> findAllByUserAndProblem_Difficulty(
            User user,
            String difficulty
    );

    void deleteByUserAndProblem(User user, Problem problem);

    UserQuestion findByUserAndProblem(User user, Problem problem);
}
