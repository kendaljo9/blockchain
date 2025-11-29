// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

/// @title SimpleDonationSnapshotWatchdog
/// @notice 프론트엔드에서 만든 '요약 문자열 한 줄'과 그때의 블록 번호만 저장하는 CCTV용 컨트랙트
/// @dev NFT 인증 카드 발행 기능 추가
contract SimpleDonationSnapshotWatchdog {
    /// @notice 마지막으로 저장된 스냅샷 문자열
    string public lastSnapshot;

    /// @notice 마지막 스냅샷이 저장된 블록 번호
    uint256 public lastSnapshotBlock;

    /// @notice (선택) 컨트랙트 배포자 주소
    address public owner;

    /// @notice NFT 토큰 ID 카운터
    uint256 private _tokenIdCounter;

    /// @notice 토큰 ID별 기부 정보 구조체
    struct DonationNFT {
        uint256 tokenId;
        string donorNickname;
        string foundationName;
        string beneficiaryLabel;
        uint256 amount;
        string createdAt;
        uint256 mintedBlock;
    }

    /// @notice 토큰 ID별 NFT 정보 매핑
    mapping(uint256 => DonationNFT) public donationNFTs;

    /// @notice 주소별 보유 토큰 ID 목록
    mapping(address => uint256[]) public ownedTokens;

    /// @notice 스냅샷이 저장될 때마다 발생하는 이벤트
    event SnapshotSaved(string snapshot, uint256 blockNumber, address caller);

    /// @notice NFT가 발행될 때마다 발생하는 이벤트
    event NFTMinted(
        uint256 indexed tokenId,
        address indexed to,
        string donorNickname,
        string foundationName,
        string beneficiaryLabel,
        uint256 amount,
        string createdAt
    );

    /// @dev 배포 시 owner를 설정
    constructor() {
        owner = msg.sender;
        _tokenIdCounter = 0;
    }

    /// @notice 새로운 스냅샷 문자열을 저장
    /// @dev 데모용으로 누구나 호출 가능. 실제 서비스에서는 접근제어(onlyOwner 등) 추가 고려.
    /// @param snapshot 프론트에서 생성한 요약 문자열 한 줄
    function saveSnapshot(string memory snapshot) public {
        lastSnapshot = snapshot;
        lastSnapshotBlock = block.number;

        emit SnapshotSaved(snapshot, block.number, msg.sender);
    }

    /// @notice 기부 NFT 발행
    /// @dev saveSnapshot과 함께 호출하거나 별도로 호출 가능
    /// @param donorNickname 기부자 이름
    /// @param foundationName 재단 이름 (개인 기부인 경우 "개인")
    /// @param beneficiaryLabel 수혜자 라벨
    /// @param amount 기부 금액
    /// @param createdAt 생성 시각 문자열
    /// @return tokenId 발행된 NFT 토큰 ID
    function mintDonationNFT(
        string memory donorNickname,
        string memory foundationName,
        string memory beneficiaryLabel,
        uint256 amount,
        string memory createdAt
    ) public returns (uint256) {
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;

        donationNFTs[tokenId] = DonationNFT({
            tokenId: tokenId,
            donorNickname: donorNickname,
            foundationName: foundationName,
            beneficiaryLabel: beneficiaryLabel,
            amount: amount,
            createdAt: createdAt,
            mintedBlock: block.number
        });

        ownedTokens[msg.sender].push(tokenId);

        emit NFTMinted(
            tokenId,
            msg.sender,
            donorNickname,
            foundationName,
            beneficiaryLabel,
            amount,
            createdAt
        );

        return tokenId;
    }

    /// @notice 스냅샷 저장과 NFT 발행을 함께 수행
    /// @param snapshot 스냅샷 문자열
    /// @param donorNickname 기부자 이름
    /// @param foundationName 재단 이름
    /// @param beneficiaryLabel 수혜자 라벨
    /// @param amount 기부 금액
    /// @param createdAt 생성 시각 문자열
    /// @return tokenId 발행된 NFT 토큰 ID
    function saveSnapshotAndMintNFT(
        string memory snapshot,
        string memory donorNickname,
        string memory foundationName,
        string memory beneficiaryLabel,
        uint256 amount,
        string memory createdAt
    ) public returns (uint256) {
        saveSnapshot(snapshot);
        return mintDonationNFT(donorNickname, foundationName, beneficiaryLabel, amount, createdAt);
    }

    /// @notice 특정 주소가 보유한 NFT 토큰 ID 목록 조회
    /// @param user 조회할 주소
    /// @return 토큰 ID 배열
    function getOwnedTokens(address user) public view returns (uint256[] memory) {
        return ownedTokens[user];
    }

    /// @notice 특정 토큰 ID의 NFT 정보 조회
    /// @param tokenId 토큰 ID
    /// @return NFT 정보 구조체
    function getDonationNFT(uint256 tokenId) public view returns (DonationNFT memory) {
        return donationNFTs[tokenId];
    }

    /// @notice 현재까지 발행된 NFT 총 개수 조회
    /// @return 총 NFT 개수
    function totalSupply() public view returns (uint256) {
        return _tokenIdCounter;
    }
}
