// Get current count (or start from 0)
  let refreshCount = localStorage.getItem("refreshCount");

  if (!refreshCount) {
    refreshCount = 0;
  }

  // Increase count
  refreshCount++;

  // Save back to storage
  localStorage.setItem("refreshCount", refreshCount);

  console.log("Page refreshed " + refreshCount + " times");

  // Example condition
  if (refreshCount >= 3) {
    console.log("You have refreshed 3 times!");
  }