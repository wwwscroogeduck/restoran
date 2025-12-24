import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { useGetFavoritesQuery, useAddFavoriteMutation, useRemoveFavoriteMutation } from "../../store/api/apiSlice";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { getAllMenuItems, MenuItem } from "../../utils/menuData";
import { getMenuItemImage } from "../../utils/getMenuItemImage";
import { dishPizza } from "../../utils/menuImages";
import "./DishPage.css";

const DishPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [dish, setDish] = useState<MenuItem | null>(null);
  const [relatedDishes, setRelatedDishes] = useState<MenuItem[]>([]);
  
  const { data: favoritesData } = useGetFavoritesQuery(user?.id || 0, { skip: !user?.id });
  const isFavorite = favoritesData?.favorites?.includes(id || '') || false;
  const [addFavorite] = useAddFavoriteMutation();
  const [removeFavorite] = useRemoveFavoriteMutation();

  const getHeartButtonClassName = (favorite: boolean) => {
    return favorite ? "dish-page__heart-button dish-page__heart-button--active" : "dish-page__heart-button";
  };

  const getHeartButtonTitle = (favorite: boolean) => {
    return favorite ? "Удалить из избранного" : "Добавить в избранное";
  };

  useEffect(() => {
    if (!id) return;

    const allDishes = getAllMenuItems();
    const foundDish = allDishes.find((item) => item.id === id);

    if (foundDish) {
      setDish(foundDish);

      const related = allDishes
        .filter(
          (item) => item.category === foundDish.category && item.id !== id
        )
        .slice(0, 4);
      setRelatedDishes(related);
    }
  }, [id]);

  const handleToggleFavorite = async () => {
    if (!user?.id || !id) {
      navigate("/login");
      return;
    }

    try {
      if (isFavorite) {
        await removeFavorite({ userId: user.id, dishId: id }).unwrap();
      } else {
        await addFavorite({ userId: user.id, dishId: id }).unwrap();
      }
    } catch (error) {
      console.error('Ошибка при изменении избранного:', error);
    }
  };

  if (!dish) {
    return (
      <div className="app">
        <Header />
        <div className="dish-page">
          <div className="dish-page__container">
            <div className="dish-page__not-found">
              <p className="dish-page__not-found-text">Блюдо не найдено</p>
              <button
                onClick={() => navigate("/menu")}
                className="dish-page__back-button"
              >
                Вернуться в меню
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const dishImage = getMenuItemImage(dish.id) || dishPizza;

  return (
    <div className="app">
      <Header />
      <div className="dish-page">
        <div className="dish-page__container">
          <button
            onClick={() => navigate("/menu")}
            className="dish-page__back-link"
          >
            ← Вернуться в меню
          </button>

          <div className="dish-page__main">
            <div className="dish-page__image-wrapper">
              <img
                src={dishImage}
                alt={dish.name}
                className="dish-page__image"
              />
              {user && (
                <button
                  onClick={handleToggleFavorite}
                  className={getHeartButtonClassName(isFavorite)}
                  title={getHeartButtonTitle(isFavorite)}
                >
                  ♥
                </button>
              )}
            </div>

            <div className="dish-page__content">
              <h1 className="dish-page__title">{dish.name}</h1>

              <div className="dish-page__meta">
                <span className="dish-page__weight">{dish.weight}</span>
                <span className="dish-page__category">{dish.category}</span>
              </div>

              <div className="dish-page__price">{dish.price} ₽</div>

              <p className="dish-page__description">{dish.description}</p>

              {dish.ingredients && dish.ingredients.length > 0 && (
                <div className="dish-page__ingredients">
                  <h3 className="dish-page__ingredients-title">Ингредиенты</h3>
                  <div className="dish-page__ingredients-list">
                    {dish.ingredients.map((ingredient: string) => (
                      <span key={ingredient} className="dish-page__ingredient">
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => navigate("/booking")}
                className="dish-page__order-button"
              >
                Добавить в заказ
              </button>
            </div>
          </div>

          {relatedDishes.length > 0 && (
            <div className="dish-page__related">
              <h2 className="dish-page__related-title">
                Также можете посмотреть другие блюда
              </h2>

              <div className="dish-page__related-grid">
                {relatedDishes.map((relatedDish) => {
                  const relatedImage =
                    getMenuItemImage(relatedDish.id) || dishPizza;
                  return (
                    <div
                      key={relatedDish.id}
                      onClick={() => navigate(`/dish/${relatedDish.id}`)}
                      className="dish-page__related-item"
                    >
                      {relatedImage && (
                        <div className="dish-page__related-image-wrapper">
                          <img
                            src={relatedImage}
                            alt={relatedDish.name}
                            className="dish-page__related-image"
                          />
                        </div>
                      )}
                      <div className="dish-page__related-content">
                        <h3 className="dish-page__related-name">
                          {relatedDish.name}
                        </h3>
                        <p className="dish-page__related-description">
                          {relatedDish.description}
                        </p>
                        <div className="dish-page__related-meta">
                          <span className="dish-page__related-weight">
                            {relatedDish.weight}
                          </span>
                          <span className="dish-page__related-price">
                            {relatedDish.price} ₽
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DishPage;
