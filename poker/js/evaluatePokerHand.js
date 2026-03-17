
/**
 * @typedef {Object} Card
 * @property {string} suit - Suit of the card - Either "club", "spade", "diamond" or "heart"
 * @property {number} rank - Number rank of the card - So 1 for Ace, 2 for Two, 3 for Three, and so on, until 10 for Ten, then 11 for Jack, 12 for Queen and 13 for King
 */

/**
 * Given a poker hand of 5 cards, examines the cards and returns a string describing the type of win.
 *
 * @param {Array.<Card>} hand - Array of the card objects that make up the poker hand.
 * @returns {string} - Returns a string for the type of the win detected:
 *		"highcard" - Five cards which do not form any of the combinations below
 *		"pair" - A hand with two cards of equal rank and three cards which are different from these and from each other
 *		"twopair" - A hand with two pairs of different ranks
 *		"threeofakind" - Three cards of the same rank plus two unequal cards
 *		"straight" - Five cards of mixed suits in sequence
 *		"flush" - Five cards of the same suit
 *		"fullhouse" - Three cards of one rank and two cards of another rank
 *		"fourofakind" - Four cards of the same rank and the fifth card can be anything
 *		"straightflush" - Five cards of the same suit in sequence
 *		"royalflush" - A 10, Jack, Queen, King and Ace ranked cards of the same suit
 */
function evaluatePokerHand( hand ) {
	
	//Iterate over the array to provide a count of each suit and rank in the hand
	const cardCounts = hand.reduce((acc, { suit, rank }) => {
		acc.suits[suit] = (acc.suits[suit] || 0) + 1;
		acc.ranks[rank] = (acc.ranks[rank] || 0) + 1;
		return acc;
		}, { suits: {}, ranks: {} });

	let winType = checkRankCounts(cardCounts.ranks, cardCounts.suits);

	if(winType !== ""){
		return winType;
	}

	let straightCheck = checkForStraightsAndFlush(cardCounts.ranks, cardCounts.suits);

	if(straightCheck !== ""){
		return straightCheck;
	}
	
	return "highcard";
}

//checks how often a given rank appears in the hand for pairs to four of a kind wins
function checkRankCounts(ranks){
	if(Object.values(ranks).includes(4)){
		return "fourofakind";
	}
	if(Object.values(ranks).includes(3) && Object.values(ranks).includes(2)){
		return "fullhouse";
	}
	if(Object.values(ranks).includes(3)){
		return "threeofakind";
	}
	
	if(Object.values(ranks).filter(v => v === 2).length === 2){
		return "twopair";
	}
	if(Object.values(ranks).includes(2)){
		return "pair";
	}
	
	return "";
}

//Checks if the hand does have a straight and if so then check if potential for flush straight combo
function checkForStraightsAndFlush(ranks,suits){
	//sort out the ranks so we can loop through to see if they go up by 1. NOTE royals made tricky as ace is number 1
	const sortedRanks = Object.keys(ranks).map(Number).sort((a, b) => a - b);
	let flushCheck = checkSuitCounts(suits);
	for (let i = 0; i < sortedRanks.length; i++) {
		let first = sortedRanks[0];
		let second = sortedRanks[1];

		let currentRank = sortedRanks[i];
  		let nextRank = sortedRanks[i + 1];


		if(i === sortedRanks.length - 1){
			
			if(flushCheck === "flush" && first === 1 && second === 10){
				return "royalflush";
			}

			return "straight" + flushCheck;
		}
		
		if(nextRank === currentRank + 1){
			continue
		}else{
			//this check is potential for royals
			if(first === 1 && second === 10 && i === 0){
				continue;
			}
			return flushCheck;
		}		
	}
}

//Checks if all 5 suits match for flushes
function checkSuitCounts(suits){
	if(Object.values(suits).includes(5)){
		return "flush"
	}
	return "";
}


module.exports = evaluatePokerHand;
