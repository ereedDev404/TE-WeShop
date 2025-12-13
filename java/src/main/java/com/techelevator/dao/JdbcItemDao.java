package com.techelevator.dao;

import com.techelevator.model.Item;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class JdbcItemDao implements ItemDao {

    private final JdbcTemplate jdbcTemplate;

    public JdbcItemDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void addItem(int listId, Item item){
        String sql = "INSERT INTO list_item (list_id, item_name, quantity, added_by, added_at) VALUES (?, ?, ?, ?, NOW())";
        jdbcTemplate.update(sql, listId, item.getItemName(), item.getQuantity(), item.getAddedBy());
    }

    @Override
    public void deleteItem(int listId, int itemId){
        String sql = "DELETE FROM list_item WHERE list_id = ? AND item_id = ?";
        jdbcTemplate.update(sql, listId, itemId);
    }

    @Override
    public void updateItem(int listId, int itemId, Item updatedItem) {
        String sql = "UPDATE list_item SET item_name = ?, quantity = ?, last_modified_by = ?, last_modified_at = NOW() " +
                "WHERE list_id = ? AND item_id = ?";
        jdbcTemplate.update(sql, updatedItem.getItemName(), updatedItem.getQuantity(),
                updatedItem.getLastModifiedBy(), listId, itemId);
    }

    @Override
    public void clearListAndRelease(int listId){
        String sql = "DELETE FROM list_item WHERE list_id = ?";
        jdbcTemplate.update(sql,listId);

        String unclaimSql = "UPDATE shopping_list SET claimed_by = NULL WHERE id = ?";
        jdbcTemplate.update(unclaimSql, listId);
    }
}
