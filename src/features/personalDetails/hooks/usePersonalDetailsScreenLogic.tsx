const usePersonalDetailsScreenLogic = () => {
  const handleRequestCorrectionPress = () => {
    console.log('Request correction pressed');
  };
  return {
    handleRequestCorrectionPress,
  };
};

export default usePersonalDetailsScreenLogic;
