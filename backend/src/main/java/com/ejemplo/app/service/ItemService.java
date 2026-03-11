package com.ejemplo.app.service;

import com.ejemplo.app.model.Item;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class ItemService {

    private final ObjectMapper mapper = new ObjectMapper();

    @Value("${app.data.path:data/items.json}")
    private String dataPath;

    public List<Item> leerTodos() throws IOException {
        File archivo = new File(dataPath);
        if (!archivo.exists()) {
            return new ArrayList<>();
        }
        return mapper.readValue(archivo, new TypeReference<List<Item>>() {});
    }

    public Item agregar(Item nuevo) throws IOException {
        List<Item> lista = leerTodos();

        long maxId = lista.stream().mapToLong(Item::getId).max().orElse(0);
        nuevo.setId(maxId + 1);

        lista.add(nuevo);
        guardar(lista);
        return nuevo;
    }

    private void guardar(List<Item> lista) throws IOException {
        File archivo = new File(dataPath);
        archivo.getParentFile().mkdirs();
        mapper.writerWithDefaultPrettyPrinter().writeValue(archivo, lista);
    }
}