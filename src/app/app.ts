import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('library_management');

  books = [
    {
      title:"Angular Basics",
      category:"Programming",
      available:true
    },
    {
      title:"JavaScript Guide",
      category:"Programming",
      available:false
    },
    {
      title:"Harry Potter",
      category:"Novel",
      available:true
    }
  ];

  searchText = '';
  selectedCategory = 'All';

   get searchBooks() {
    return this.books.filter(books =>
      books.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  get filteredBooks() {
    return this.books.filter(book => {
      if (this.selectedCategory === "All") {
        return true;
      }
      return book.category === this.selectedCategory;
    });
  }
  
  borrowBook(books:any){
  books.available = false;
}
}