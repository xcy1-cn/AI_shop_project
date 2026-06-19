// package main

// import "fmt"

// func main() {

// 	product := Product{
// 		id:    10086,
// 		name:  "iphone",
// 		price: 1000,
// 		stock: 100,
// 	}

// 	fmt.Println("product:", product)
// 	fmt.Println("can buy:", CanBuy(product))
// }

// func CanBuy(product Product) string {
// 	if product.stock <= 0 {
// 		return "no"
// 	}
// 	return "yes"
// }

// type Product struct {
// 	id    int
// 	name  string
// 	price float64
// 	stock int
// }

package main

import (
	"fmt"
)

type Product struct {
	id    int
	name  string
	price float64
	stock int
}

func (p Product) CanBuy() string {
	if p.stock <= 0 {
		return "no"
	}
	return "yes"
}

func main() {

	product := Product{
		id:    10086,
		name:  "iphone",
		price: 1000,
		stock: 100,
	}

	fmt.Println("product:", product)
	fmt.Println("can buy:", product.CanBuy())
	fmt.Println(product)

	names := []string{"iphone", "huawei", "xiaomi", "google", "vivo", "iphone", "huawei", "xiaomi", "google", "vivo"}
	products := []Product{}
	for i := 0; i < 10; i++ {
		product := Product{
			id:    i + 1,
			name:  names[i],
			price: float64(100 * (i + 1)),
			stock: i * 10,
		}
		products = append(products, product)
	}

	fmt.Println("products:", products)
	fmt.Println("FindProductById:", FindProductById(products, 10))
	fmt.Println("FindProductById:", FindProductById(products, 20))
}

// func FindProductById(products []Product, id int) bool {
// 	for _, v := range products {
// 		if id == v.id {
// 			return true
// 		}
// 	}
// 	return false
// }

func FindProductById(products []Product, id int) *Product {
	for i := range products {
		if id == products[i].id {
			return &products[i]
		}
	}
	return nil
}
