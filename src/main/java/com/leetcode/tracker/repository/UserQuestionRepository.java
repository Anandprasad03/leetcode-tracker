
package com.leetcode.tracker.repository;

import com.leetcode.tracker.entity.User;
import com.leetcode.tracker.entity.Problem;
import com.leetcode.tracker.entity.UserQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserQuestionRepository
        extends JpaRepository<UserQuestion, Long> {

    boolean existsByUserAndProblem(User user, Problem problem);

    List<UserQuestion> findAllByUser(User user);
}
