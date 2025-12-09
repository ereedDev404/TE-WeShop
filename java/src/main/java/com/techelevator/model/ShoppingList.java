package com.techelevator.model;

import java.util.List;

public class ShoppingList {
    private int listId;
    private List<Item> items;

    public int getListId() {
        return listId;
    }

    public void setListId(int listId) {
        this.listId = listId;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }
}
