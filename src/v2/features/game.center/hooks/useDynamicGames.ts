// import {useEffect, useState} from 'react';
// import {useSelector} from 'react-redux';
// import {getUserDetails} from 'urpay/redux/redux.selectors';
// import {Util} from 'urpay/utils/index';
// import {GameConfig} from '../types';
// import gameCenterAPI from '../api';
// import GameCenterConfig from '../utils/config';


// export const useDynamicGames = () => {
//   const [dynamicGames, setDynamicGames] = useState<GameConfig[]>([]);
//   const UserDetails = useSelector(getUserDetails);

//   useEffect(() => {
//     const fetchDynamicGames = async () => {
//       try {
//         // Get game configuration from Firebase remote config (same as old gameContainer)
//         const config = GameCenterConfig.getInstance();
//         const isUserActive = UserDetails.checkUserStatus === Util.Constants.USER_STATUS.ACTIVE;
        
//         const raw = config.getConfig();
//         const howToPlay = raw?.howToPlay;
//         const game: GameConfig = {
//           id: raw.id ?? 'weekend_game',
//           // Pass raw i18n keys — the <Text> component translates via {key: ...}
//           title: howToPlay?.title || (raw as any)?.title || 'Weekend Game',
//           description: howToPlay?.description || (raw as any)?.description || 'Collect coins and win!',
//           status: isUserActive && config.getGameStatus() ? 'active' : 'inactive',
//           image: config.getImageUrl('scoreScreenMainImage') || '',
//           attempts: 0,
//           gameUrl: raw.gameUrl,
//           assets: raw.assets,
//           transactionType: raw.transactionType,
//           limitLeaderBoardNumber: raw.limitLeaderBoardNumber,
//           startDate: raw.startDate,
//           endDate: raw.endDate,
//           maxScore: raw.maxScore,
//           maxUsedAttempts: raw.maxUsedAttempts,
//           moreLivesEnabled: raw.moreLives?.length > 0,
//           howToPlay: howToPlay,
//           isDynamic: true,
//         };

//         setDynamicGames([game]);

//         gameCenterAPI.checkUserEligibility().then((response: any) => {
//           if (!response?.withError) {
//             setDynamicGames((prevGames) => {
//               if (prevGames.length === 0) return prevGames;
//               const updatedGame = { ...prevGames[0] };
//               updatedGame.attempts = response?.remainingAttempts ?? 0;
//               updatedGame.status =
//                 isUserActive && config.getGameStatus() ? 'active' : 'inactive';
//               return [updatedGame, ...prevGames.slice(1)];
//             });
//           }
//         }).catch((error) => {
//           console.warn('Failed to check game eligibility:', error);
//         });
//       } catch (error) {
//         console.error('Failed to fetch dynamic games from Firebase config:', error);
//         // Fallback to showing the Weekend game with default values
//         const fallbackGame: GameConfig = {
//           id: 'weekend_game',
//           title: 'Weekend Game',
//           description: 'Collect coins and win!',
//           status: 'active',
//           image: 'RevampCardGame',
//           attempts: 3,
//         };
//         setDynamicGames([fallbackGame]);
//       }
//     };

//     fetchDynamicGames();
//   }, [UserDetails]);

//   return dynamicGames;
// };