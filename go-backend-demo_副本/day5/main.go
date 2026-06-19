package main

import (
	"encoding/json"
	"net/http"
	"strconv"
)

type Product struct {
	ID    int     `json:"id"`
	Name  string  `json:"name"`
	Price float64 `json:"price"`
	Stock int     `json:"stock"`
}

var products = []Product{
	{ID: 1, Name: "iphone", Price: 1000, Stock: 10},
	{ID: 2, Name: "huawei", Price: 2000, Stock: 20},
	{ID: 3, Name: "xiaomi", Price: 3000, Stock: 30},
	{ID: 4, Name: "google", Price: 4000, Stock: 40},
	{ID: 5, Name: "vivo", Price: 5000, Stock: 50},
}

var nextID = len(products) + 1

func main() {
	http.HandleFunc("/products", getProducts)
	http.HandleFunc("/product", getProductByID)
	http.HandleFunc("/product/add", addProduct)
	http.HandleFunc("/product/delete", deleteProductByID)
	http.HandleFunc("/product/update", updateProductByID)

	http.ListenAndServe(":8080", nil)
}

func getProducts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(products)
}

func getProductByID(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	id, err := getIDFromQuery(r)
	if err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}

	product := findProductByID(products, id)
	if product == nil {
		http.Error(w, "product not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(product)
}

func addProduct(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var product Product
	err := json.NewDecoder(r.Body).Decode(&product)
	if err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	product.ID = nextID
	nextID++

	products = append(products, product)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(product)
}

func deleteProductByID(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodDelete {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	id, err := getIDFromQuery(r)
	if err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}

	index := haveProductIndexByID(products, id)
	if index == -1 {
		http.Error(w, "product not found", http.StatusNotFound)
		return
	}

	products = append(products[:index], products[index+1:]...)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(products)
}

func updateProductByID(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPut {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	id, err := getIDFromQuery(r)
	if err != nil {
		http.Error(w, "invalid id", http.StatusBadRequest)
		return
	}

	index := haveProductIndexByID(products, id)
	if index == -1 {
		http.Error(w, "product not found", http.StatusNotFound)
		return
	}

	var productBody Product
	err = json.NewDecoder(r.Body).Decode(&productBody)
	if err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	products[index].Name = productBody.Name
	products[index].Price = productBody.Price
	products[index].Stock = productBody.Stock

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(products[index])
}

func getIDFromQuery(r *http.Request) (int, error) {
	idStr := r.URL.Query().Get("id")
	return strconv.Atoi(idStr)
}

func findProductByID(products []Product, id int) *Product {
	for i := range products {
		if products[i].ID == id {
			return &products[i]
		}
	}
	return nil
}

func haveProductIndexByID(products []Product, id int) int {
	for i := range products {
		if products[i].ID == id {
			return i
		}
	}
	return -1
}
