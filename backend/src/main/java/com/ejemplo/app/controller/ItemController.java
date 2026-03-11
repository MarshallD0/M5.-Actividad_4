package com.ejemplo.app.controller;

import com.ejemplo.app.model.Item;
import com.ejemplo.app.service.ItemService;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<Item> listar() throws IOException {
        return service.leerTodos();
    }

    @PostMapping
    public Item crear(@RequestBody Item item) throws IOException {
        return service.agregar(item);
    }
}