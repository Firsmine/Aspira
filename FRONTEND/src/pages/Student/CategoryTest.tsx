import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryServices";

interface Category {
  id: number;
  name: string;
  slug: string;
}
function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        console.log(response);
        setCategories(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to get category");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return <p>Loading categories...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  return (
    <main>
      <h1>Aspira</h1>
      <p>Setiap suara punya ruang untuk didengar.</p>

      <h2>Kategori Aspirasi</h2>

      {categories.map((category) => (
        <div key={category.id}>{category.name}</div>
      ))}
    </main>
  );
}

export default HomePage;
