package com.techelevator.controller;

import com.techelevator.dao.ShoppingListDao;
import com.techelevator.model.Item;
import com.techelevator.model.ShoppingList;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/list")
public class ShoppingListController {

    private ShoppingListDao shoppingListDao;

    public ShoppingListController(ShoppingListDao shoppingListDao) {
        this.shoppingListDao = shoppingListDao;
    }

    @RequestMapping(path = "/{id}", method = RequestMethod.GET)
    public ShoppingList getList(@PathVariable int id) {
        return shoppingListDao.getShoppingListById(id);
    }

    @RequestMapping(method = RequestMethod.POST)
    public ShoppingList createList() {
        return shoppingListDao.createShoppingList();
    }
}
