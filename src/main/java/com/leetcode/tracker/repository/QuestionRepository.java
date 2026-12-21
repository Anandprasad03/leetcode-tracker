
package com.leetcode.tracker.repository;

import com.leetcode.tracker.entity.Problem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface QuestionRepository extends JpaRepository<Problem, Long> {

    Optional<Problem> findByLeetcodeUrl(String leetcodeUrl);

    Optional<Problem> findByTitle(String title);
}
