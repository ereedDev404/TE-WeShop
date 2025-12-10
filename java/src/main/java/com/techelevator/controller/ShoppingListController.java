package com.techelevator.controller;

import com.techelevator.dao.ShoppingListDao;
import com.techelevator.model.Item;
import com.techelevator.model.NewShoppingListDto;
import com.techelevator.model.ShoppingList;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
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
    public ShoppingList createList(@RequestBody NewShoppingListDto newShoppingList) {
        return shoppingListDao.createShoppingList(newShoppingList);
    }
}
