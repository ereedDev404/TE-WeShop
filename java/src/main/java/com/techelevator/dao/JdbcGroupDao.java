package com.techelevator.dao;

import com.techelevator.model.Group;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class JdbcGroupDao implements GroupDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcGroupDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public Group getGroupById(int id) {
        //TODO: add functionality
        return null;
    }

    @Override
    public Group createGroup() {
        //TODO: add functionality
        return null;
    }
}
