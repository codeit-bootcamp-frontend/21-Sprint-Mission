function Profile({ profileImg, nickname, updatedAt }) {
  return (
    <div className="flex items-center gap-2">
      <img src={profileImg} alt="profileImg" className="w-8 h-8 rounded-full" />
      <div className="flex flex-col items-start">
        <span className="text-xs-regular text-gray-600">{nickname}</span>
        <span className="text-xs-regular text-gray-400">{updatedAt}</span>
      </div>
    </div>
  );
}

export default Profile;
