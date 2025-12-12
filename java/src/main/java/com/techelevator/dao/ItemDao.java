package com.techelevator.dao;

import com.techelevator.model.Item;

public interface ItemDao {

    void deleteItem(int listId, int itemId);

    void updateItem(int listId, int itemId, Item updatedItem);

    void clearListAndRelease(int listId);

    void addItem(int listId, Item item);

}
