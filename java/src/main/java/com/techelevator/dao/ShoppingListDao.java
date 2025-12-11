package com.techelevator.dao;

import com.techelevator.model.NewShoppingListDto;
import com.techelevator.model.ShoppingList;

public interface ShoppingListDao {
    ShoppingList getShoppingListById(int id);

    ShoppingList createShoppingList(NewShoppingListDto newShoppingList);

    boolean claimList(int listId, int userId);

    void unclaimList(int listId);
}
