package main

import "fmt"

func main() {
	slice := []int{1, 3, 4, 5, 6}
	fmt.Println(slice)

	// top := slice[len(slice)-1]
	stack := slice[1:]

	fmt.Println(stack)
}

func twoSum(nums []int, target int) []int {
	m := make(map[int]int)

	for i, num := range nums {
		need := target - num

		if index, ok := m[need]; ok {
			return []int{index, i}
		}

		m[num] = i
	}

	return nil
}

func reverseString(s []byte) {
	left, right := 0, len(s)-1

	for left < right {
		s[left], s[right] = s[right], s[left]

		left++
		right--
	}
}

func reverseString(s)

func binarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2

		if nums[mid] == target {
			return mid
		}

		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}

func binarySearch1(nums []int, target int) int {
	left, right := 0, len(nums)-1

	for left <= right {
		mid := left + (right-left)/2

		if nums[mid] == target {
			return mid
		}

		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}

	}
	return -1
}
