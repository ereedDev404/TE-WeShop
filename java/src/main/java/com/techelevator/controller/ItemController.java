package com.techelevator.controller;

import com.techelevator.dao.ItemDao;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class ItemController {

    private ItemDao itemDao;

    public ItemController(ItemDao itemDao){
        this.itemDao = itemDao;
    }

    @DeleteMapping("/lists/{listId}/items/{itemId}")
    public void deleteItemFromList(@PathVariable int listId, @PathVariable int itemId){
        itemDao.deleteItem(listId, itemId);
    }
}
