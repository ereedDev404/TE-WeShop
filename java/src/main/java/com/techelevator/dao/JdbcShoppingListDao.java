package com.techelevator.dao;

import com.techelevator.model.ShoppingList;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class JdbcShoppingListDao implements ShoppingListDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcShoppingListDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public ShoppingList getShoppingListById(int id) {
        //TODO: Add functionality
        return null;
    }

    @Override
    public ShoppingList createShoppingList() {
        //TODO: Add functionality
        return null;
    }
}
