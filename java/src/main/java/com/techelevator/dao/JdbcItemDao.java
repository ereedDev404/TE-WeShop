package com.techelevator.dao;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class JdbcItemDao implements ItemDao {

    private final JdbcTemplate jdbcTemplate;

    public JdbcItemDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void deleteItem(int listId, int itemId){
        String sql = "DELETE FROM list_item WHERE list_id = ? AND item_id = ?";
        jdbcTemplate.update(sql, listId, itemId);
    }
}
