import { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AuthContext } from './authContext';
import { getFavourites, addFavourite, removeFavourite } from '../api/threadstock-api';

export const FavouritesContext = createContext(null); //eslint-disable-line

const FavouritesContextProvider = ({ children }) => { //eslint-disable-line
    const { isAuthenticated } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const { data: favourites = [] } = useQuery({
        queryKey: ['favourites'],
        queryFn: getFavourites,
        enabled: isAuthenticated, // only fetch when logged in
    });

    const refresh = () => queryClient.invalidateQueries({ queryKey: ['favourites'] });
    const add = useMutation({ mutationFn: addFavourite, onSuccess: refresh });
    const remove = useMutation({ mutationFn: removeFavourite, onSuccess: refresh });

    const isFavourite = (id) => favourites.some(item => item._id === id);
    const toggleFavourite = (id) => (isFavourite(id) ? remove.mutate(id) : add.mutate(id));

    return (
        <FavouritesContext.Provider value={{ favourites, isFavourite, toggleFavourite }}>
            {children}
        </FavouritesContext.Provider>
    );
};

export default FavouritesContextProvider;