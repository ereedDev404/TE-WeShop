package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.NewShoppingListDto;
import com.techelevator.model.ShoppingList;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.stereotype.Component;

@Component
public class JdbcShoppingListDao implements ShoppingListDao{

    private final JdbcTemplate jdbcTemplate;

    public JdbcShoppingListDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public ShoppingList getShoppingListById(int id) {
        ShoppingList shoppingList = null;
        String sql = "select * from shopping_list where list_id = ?;";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql, id);
            if (results.next()) {
                shoppingList = mapRowToShoppingList(results);
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
        return shoppingList;
    }

    @Override
    public ShoppingList createShoppingList(NewShoppingListDto newShoppingList) {
        ShoppingList shoppingList = null;
        String sql = "insert into shopping_list (group_id, list_name, created_by) " +
                "values (?, ?, ?) returning list_id;";
        int newListId = jdbcTemplate.queryForObject(sql, int.class, newShoppingList.getGroupId(),
                newShoppingList.getListName(), newShoppingList.getCreatedBy());

        shoppingList = getShoppingListById(newListId);
        return shoppingList;
    }

    private ShoppingList mapRowToShoppingList(SqlRowSet rs) {
        ShoppingList shoppingList = new ShoppingList();
        shoppingList.setListId(rs.getInt("list_id"));
        shoppingList.setGroupId(rs.getInt("group_id"));
        shoppingList.setListName(rs.getString("list_name"));
        shoppingList.setRetailer(rs.getString("retailer"));
        shoppingList.setCreatedBy(rs.getInt("created_by"));
        shoppingList.setCreatedAt(rs.getString("created_at"));
        shoppingList.setClaimedBy(rs.getInt("claimed_by"));
        shoppingList.setCreatedAt(rs.getString("claimed_at"));

        return shoppingList;
    }
}
