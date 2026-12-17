import { buildCategoryIdeas } from "./builder";

export const totHonIdeas = buildCategoryIdeas("tot-hon", [
  {
    t: "Dọn gọn mặt bàn làm việc hoàn toàn trống trải",
    d: "Loại bỏ giấy tờ thừa, cốc cũ và sắp xếp dây sạc ngăn nắp trên bàn làm việc.",
    w: "Không gian sạch giúp não giảm tải thị giác và tăng khả năng tập trung ngay lập tức.",
    s: ["Thu gom toàn bộ đồ vật xuống khỏi mặt bàn", "Lau sạch bụi và phân loại chỉ giữ lại 3 vật cần thiết", "Buộc gọn dây cáp và đặt lại đồ đúng vị trí"],
    m: 15, df: "De", tg: ["khong-gian", "tap-trung"]
  },
  {
    t: "Gấp chăn gối phẳng phiu ngay sau khi rời giường",
    d: "Hoàn tất việc dọn giường như chiến thắng kỷ luật đầu tiên trong ngày.",
    w: "Tạo hiệu ứng domino tâm lý giúp bạn dễ dàng giữ nếp ngăn nắp cho các việc tiếp theo.",
    s: ["Giũ thẳng ga trải giường cho hết nếp nhăn", "Gấp chăn vuông vắn đặt gọn cuối giường", "Xếp gối ngay ngắn và mở rèm đón sáng"],
    m: 5, df: "De", tg: ["buoi-sang", "thoi-quen"]
  },
  {
    t: "Tắt toàn bộ thông báo không khẩn cấp trong nửa ngày",
    d: "Chuyển điện thoại sang chế độ Không làm phiền để bảo vệ sự chú ý liên tục.",
    w: "Ngắt chuỗi kích thích dopamine vụn vặt giúp bạn làm sâu việc quan trọng.",
    s: ["Tắt thông báo mạng xã hội và ứng dụng mua sắm", "Chỉ giữ lại cuộc gọi từ người thân quan trọng", "Đặt điện thoại úp mặt ở xa tầm tay trong 4 giờ"],
    m: 30, df: "Vua", tg: ["deep-work", "cai-dien-thoai"]
  },
  {
    t: "Lập danh sách 3 việc bắt buộc xong cho ngày mai",
    d: "Chốt tối đa 3 đầu việc có tác động lớn nhất trước khi đi ngủ.",
    w: "Tránh cảm giác bận rộn giả tạo và giúp buổi sáng hôm sau khởi động không chần chừ.",
    s: ["Xem lại những việc còn tồn đọng trong tuần", "Chọn đúng 3 việc tạo khác biệt rõ rệt nhất", "Ghi thứ tự ưu tiên và chuẩn bị sẵn tài liệu cho việc số 1"],
    m: 15, df: "De", tg: ["lap-ke-hoach", "buoi-toi"]
  },
  {
    t: "Thanh lọc hộp thư đến về trạng thái sạch sẽ",
    d: "Xoá, lưu trữ hoặc huỷ đăng ký các email quảng cáo gây nhiễu hộp thư.",
    w: "Giảm căng thẳng tinh thần mỗi lần mở email và không bỏ sót tin quan trọng.",
    s: ["Bấm huỷ đăng ký ít nhất 5 bản tin không còn đọc", "Lưu trữ toàn bộ email đã xử lý xong", "Trả lời dứt điểm những email cần phản hồi dưới 2 phút"],
    m: 30, df: "Vua", tg: ["cong-so", "gon-gang"]
  },
  {
    t: "Áp dụng quy tắc 2 phút xử lý ngay việc lặt vặt",
    d: "Bất kỳ việc vặt nào tốn dưới 2 phút xuất hiện hôm nay đều làm ngay không trì hoãn.",
    w: "Chặn đứng thói quen chất đống những việc nhỏ gây nặng đầu cuối ngày.",
    s: ["Nhận diện mọi việc nhỏ như rửa ly, treo áo, trả lời tin nhắn", "Thực hiện ngay lập tức khi vừa nghĩ tới", "Ghi nhận số việc nhỏ bạn đã giải quyết gọn vào cuối ngày"],
    m: 15, df: "De", tg: ["hanh-dong", "chong-tri-hoan"]
  },
  {
    t: "Kiểm kê và loại bỏ 10 món đồ không dùng nữa",
    d: "Tìm 10 vật dụng hỏng, hết hạn hoặc quá lâu không chạm tới để bỏ hoặc đem tặng.",
    w: "Giải phóng diện tích sống và rèn kỹ năng buông bỏ sự tích trữ dư thừa.",
    s: ["Kiểm tra ngăn kéo tủ quần áo và góc học tập", "Chọn ra 10 món không sử dụng trong 6 tháng qua", "Phân loại túi rác bỏ đi và túi đồ lành để quyên góp"],
    m: 30, df: "Vua", tg: ["toi-gian", "don-dep"]
  },
  {
    t: "Hoàn thành việc khó nhất trước giờ ăn trưa",
    d: "Áp dụng nguyên tắc 'Ăn con ếch': giải quyết đầu việc bạn ngại nhất ngay đầu buổi sáng.",
    w: "Khi việc nặng nhất đã xong từ sớm, cả phần còn lại của ngày trở nên nhẹ nhõm.",
    s: ["Xác định đầu việc bạn đang né tránh suốt mấy ngày qua", "Chia nhỏ điểm khởi đầu và bấm giờ làm liên tục 25 phút", "Không mở mạng xã hội cho tới khi hoàn thành phần cốt lõi"],
    m: 60, df: "Kho", tg: ["eat-the-frog", "hieu-suat"]
  },
  {
    t: "Sắp xếp lại màn hình chính điện thoại tối giản",
    d: "Gỡ ứng dụng gây nghiện khỏi trang đầu và gom nhóm các công cụ hữu ích.",
    w: "Tạo ma sát vật lý với các thói quen xấu giúp bạn giảm thời gian lướt vô thức.",
    s: ["Đẩy các app giải trí sang trang cuối hoặc vào thư mục ẩn", "Chỉ giữ ở màn hình đầu công cụ lịch, ghi chú, nghe gọi", "Xoá bỏ ít nhất 2 ứng dụng chiếm thời gian vô ích"],
    m: 15, df: "De", tg: ["digital-detox", "thoi-quen"]
  },
  {
    t: "Đi ngủ đúng giờ và đặt điện thoại ngoài phòng ngủ",
    d: "Thiết lập ranh giới vật lý không mang màn hình lên giường đêm nay.",
    w: "Cải thiện chất lượng giấc ngủ sâu và chấm dứt cảnh thức khuya lướt mạng.",
    s: ["Cắm sạc điện thoại ở bàn phòng khách trước giờ ngủ 30 phút", "Dùng đồng hồ báo thức rời hoặc đặt âm lượng đủ nghe từ xa", "Đọc vài trang sách giấy hoặc hít thở sâu trước khi nhắm mắt"],
    m: 30, df: "Kho", tg: ["giac-ngu", "ky-luat"]
  },
  {
    t: "Dọn dẹp toàn bộ màn hình máy tính và thư mục Tải về",
    d: "Phân loại các tệp tin lộn xộn trên Desktop và Downloads vào thư mục chuẩn.",
    w: "Tiết kiệm thời gian tìm file và mang lại cảm giác chuyên nghiệp mỗi khi mở máy.",
    s: ["Tạo 4 thư mục chính: Công việc, Cá nhân, Học tập, Lưu trữ", "Di chuyển toàn bộ file trên Desktop vào đúng nơi", "Xoá sạch các bộ cài đặt và file rác trùng lặp"],
    m: 30, df: "Vua", tg: ["may-tinh", "nang-suat"]
  },
  {
    t: "Làm việc sâu một mạch không chuyển tab trình duyệt",
    d: "Chỉ mở duy nhất 1 cửa sổ phục vụ công việc hiện tại trong suốt một phiên tập trung.",
    w: "Ngăn chặn thói quen đa nhiệm gây phân mảnh não bộ và tốn thời gian khởi động lại.",
    s: ["Đóng tất cả các tab không liên quan hoặc lưu vào bookmark", "Mở chế độ toàn màn hình cho tài liệu đang làm", "Hoàn thành trọn vẹn một khối công việc rồi mới mở tab mới"],
    m: 30, df: "Vua", tg: ["tap-trung", "deep-work"]
  },
  {
    t: "Rửa sạch toàn bộ chén bát ngay sau khi ăn xong",
    d: "Không để chén bát ngâm qua đêm hay chất đống trong bồn rửa suốt hôm nay.",
    w: "Giữ căn bếp sạch mùi, gọn mắt và duy trì kỷ luật hoàn tất trọn chu trình.",
    s: ["Dọn sạch thức ăn thừa vào thùng rác ngay khi đứng dậy", "Rửa chén và lau khô mặt bếp xung quanh bồn rửa", "Xếp chén đĩa ngay ngắn lên giá thoát nước"],
    m: 15, df: "De", tg: ["nha-bep", "ky-luat"]
  },
  {
    t: "Chuẩn bị sẵn trang phục và đồ đạc cho ngày mai từ tối nay",
    d: "Là phẳng quần áo, bỏ sẵn ví, chìa khoá, thẻ xe vào túi xách trước khi ngủ.",
    w: "Loại bỏ hàng loạt quyết định nhỏ buổi sáng và giúp bạn ra khỏi nhà đúng giờ.",
    s: ["Xem dự báo thời tiết ngày mai để chọn bộ đồ phù hợp", "Kiểm tra đầy đủ vật dụng mang theo trong ba lô hoặc túi", "Đặt đôi giày và túi xách gọn ngay cửa ra vào"],
    m: 15, df: "De", tg: ["buoi-toi", "chuan-bi"]
  },
  {
    t: "Giữ đúng hẹn sớm hơn lịch định sẵn ở mọi cuộc gặp",
    d: "Có mặt trước giờ hẹn ít nhất 10 phút trong tất cả buổi làm việc hoặc gặp gỡ hôm nay.",
    w: "Sự đúng giờ là nền tảng của uy tín cá nhân và giúp bạn giữ tâm thế chủ động.",
    s: ["Kiểm tra lại lịch hẹn và ước lượng thời gian di chuyển cộng thêm dự phòng", "Cài nhắc nhở rời đi sớm hơn bình thường 15 phút", "Tận dụng thời gian chờ để đọc sách hoặc chuẩn bị ý trao đổi"],
    m: 15, df: "Vua", tg: ["dung-gio", "uy-tin"]
  },
  {
    t: "Ghi chép nhật ký thời gian thực tế trong một ngày",
    d: "Theo dõi xem từng khung giờ trong ngày bạn thực sự đang tiêu tốn cho việc gì.",
    w: "Nhận diện chính xác những lỗ hổng thời gian vô hình đang nuốt chửng ngày của bạn.",
    s: ["Kẻ bảng khung giờ từ lúc thức dậy đến tối", "Ghi nhanh hoạt động chính mỗi 1 đến 2 tiếng", "Khoanh tròn những khoảng thời gian bị lãng phí để điều chỉnh"],
    m: 30, df: "Vua", tg: ["quan-ly-thoi-gian", "tu-nhan-thuc"]
  },
  {
    t: "Nói không với một yêu cầu không phù hợp mục tiêu",
    d: "Từ chối lịch sự một cuộc hẹn, việc nhờ vả hoặc đầu việc gây phân tán hôm nay.",
    w: "Bảo vệ năng lượng và dạy người khác tôn trọng ranh giới thời gian của bạn.",
    s: ["Xem xét lời đề nghị nào đang khiến bạn gượng ép nhận lời", "Soạn câu từ chối khéo léo, rõ ràng và không viện cớ dài dòng", "Dùng thời gian giữ lại để tập trung vào việc của chính bạn"],
    m: 15, df: "Kho", tg: ["ranh-gioi", "ban-linh"]
  },
  {
    t: "Tổng vệ sinh tủ lạnh và vứt bỏ thực phẩm quá hạn",
    d: "Lấy hết đồ trong tủ lạnh ra lau chùi khay kính và sắp xếp theo hạn sử dụng.",
    w: "Bảo vệ sức khoẻ tiêu hoá và tránh lãng phí thực phẩm mua về bị quên lãng.",
    s: ["Kiểm tra hạn sử dụng từng hộp, hũ gia vị và rau củ", "Pha nước ấm lau sạch các ngăn và gioăng cao su cửa tủ", "Sắp xếp đồ sắp hết hạn ra phía trước để ưu tiên dùng sớm"],
    m: 30, df: "Vua", tg: ["nha-cua", "suc-khoe"]
  },
  {
    t: "Một ngày không than phiền hay đổ lỗi bất cứ điều gì",
    d: "Bất cứ khi nào sắp buông lời phàn nàn, hãy dừng lại và chuyển sang tìm giải pháp.",
    w: "Rèn luyện tư duy làm chủ, giữ tâm trí bình tĩnh và lan toả năng lượng tích cực.",
    s: ["Đeo một chiếc vòng hoặc nhẫn làm dấu hiệu nhắc nhở bản thân", "Mỗi lần nhận ra mình sắp ca thán, hít một hơi và đổi cách diễn đạt", "Viết lại tình huống khó chịu nhất cuối ngày cùng cách bạn giải quyết"],
    m: 60, df: "Kho", tg: ["tu-duy", "tich-cuc"]
  },
  {
    t: "Đọc kỹ hướng dẫn sử dụng của một thiết bị hoặc phần mềm bạn dùng hằng ngày",
    d: "Khám phá các phím tắt và tính năng ẩn của công cụ bạn vẫn dùng theo thói quen cũ.",
    w: "Tăng tốc độ thao tác hàng ngày lên gấp nhiều lần chỉ nhờ hiểu sâu công cụ.",
    s: ["Chọn phần mềm hay thiết bị bạn dùng nhiều nhất (trình soạn thảo, máy giặt, điện thoại)", "Tìm bảng phím tắt hoặc tính năng nâng cao chưa từng thử", "Áp dụng ngay ít nhất 3 phím tắt hoặc tính năng mới hôm nay"],
    m: 15, df: "De", tg: ["nang-suat", "toi-uu"]
  },
  {
    t: "Kiểm tra và sao lưu toàn bộ dữ liệu ảnh, tài liệu quan trọng",
    d: "Đồng bộ ảnh kỷ niệm và hồ sơ cá nhân lên ổ cứng rời hoặc đám mây an toàn.",
    w: "Phòng ngừa rủi ro mất mát không thể khôi phục khi thiết bị gặp sự cố bất ngờ.",
    s: ["Liệt kê thư mục chứa giấy tờ, hợp đồng và ảnh gia đình", "Tải lên dịch vụ lưu trữ đám mây hoặc chép sang ổ cứng dự phòng", "Xác nhận mở thử một vài file trên bản sao lưu để chắc chắn an toàn"],
    m: 30, df: "Vua", tg: ["bao-mat", "ky-thuat"]
  },
  {
    t: "Giữ tư thế ngồi thẳng lưng chuẩn công thái học cả buổi làm việc",
    d: "Điều chỉnh độ cao ghế, màn hình ngang tầm mắt và nhắc mình không gù lưng.",
    w: "Ngăn ngừa đau mỏi cổ vai gáy và thể hiện phong thái tự tin, tỉnh táo.",
    s: ["Kê màn hình lên ngang tầm nhìn thẳng", "Đặt đồng hồ nhắc kiểm tra tư thế mỗi 45 phút", "Đứng dậy vươn vai nhẹ nhàng mỗi khi hết một chu kỳ ngồi"],
    m: 30, df: "De", tg: ["cong-thai-hoc", "tu-the"]
  },
  {
    t: "Hoàn thành một ngày làm việc không mở mạng xã hội giải trí",
    d: "Cấm cửa hoàn toàn các nền tảng video ngắn và bảng tin giải trí trong giờ hành chính.",
    w: "Giành lại hàng giờ đồng hồ bị đánh cắp và cảm nhận sự tĩnh lặng của đầu óc.",
    s: ["Đăng xuất khỏi các tài khoản mạng xã hội trên trình duyệt máy tính", "Dùng tính năng giới hạn ứng dụng trên điện thoại về 0 phút ban ngày", "Thay thế khoảng trống nghỉ giải lao bằng uống nước hoặc nhìn xa cửa sổ"],
    m: 60, df: "Kho", tg: ["cai-mang-xa-hoi", "tap-trung"]
  },
  {
    t: "Làm sạch bàn phím, chuột và màn hình điện thoại",
    d: "Dùng khăn sợi nhỏ và dung dịch chuyên dụng vệ sinh các thiết bị chạm tay nhiều nhất.",
    w: "Giảm vi khuẩn tích tụ gây hại da tay, da mặt và tăng cảm hứng làm việc.",
    s: ["Tắt nguồn hoặc khoá màn hình thiết bị trước khi lau", "Dùng cọ mềm hoặc khí thổi sạch bụi kẽ phím", "Lau sạch vết vân tay trên màn hình điện thoại và ốp lưng"],
    m: 15, df: "De", tg: ["ve-sinh", "thiet-bi"]
  },
  {
    t: "Thực hiện nghi thức khởi động buổi sáng không chạm điện thoại",
    d: "Trải qua 45 phút đầu ngày sau khi thức dậy bằng uống nước, vận động và lên kế hoạch.",
    w: "Giúp não bộ tự chủ nhịp điệu ngày mới thay vì bị cuốn vào tin tức của người khác.",
    s: ["Tắt chuông báo thức và không mở ứng dụng nào trên điện thoại", "Uống một ly nước ấm và vươn giãn cơ thể", "Ngồi viết mục tiêu ngày mới trước khi kiểm tra tin nhắn"],
    m: 30, df: "Kho", tg: ["buoi-sang", "ky-luat"]
  },
  {
    t: "Rà soát và loại bỏ các đăng ký dịch vụ định kỳ không còn dùng",
    d: "Kiểm tra danh sách gói hội viên, app trả phí hàng tháng để huỷ những mục thừa.",
    w: "Bịt kín những khoản rò rỉ tài chính nhỏ tích tụ lớn qua từng năm.",
    s: ["Mở mục Quản lý đăng ký trên kho ứng dụng và lịch sử sao kê thẻ", "Khoanh vùng những gói dịch vụ ít hơn 2 lần dùng trong tháng qua", "Bấm huỷ gia hạn tự động ngay lập tức"],
    m: 15, df: "Vua", tg: ["quan-ly", "tai-chinh"]
  },
  {
    t: "Đặt tên và quy chuẩn lại toàn bộ mật khẩu yếu bằng trình quản lý",
    d: "Thay thế các mật khẩu trùng lặp dễ đoán bằng chuỗi bảo mật mạnh và bật xác thực 2 lớp.",
    w: "Bảo vệ tài khoản ngân hàng, email và danh tính số trước nguy cơ bị đánh cắp.",
    s: ["Kiểm tra danh sách mật khẩu đang lưu trên trình duyệt", "Đổi mới mật khẩu cho email chính và các tài khoản tài chính", "Kích hoạt xác thực 2 bước cho 3 dịch vụ quan trọng nhất"],
    m: 30, df: "Kho", tg: ["bao-mat", "an-toan"]
  },
  {
    t: "Làm gọn tủ giày dép và lau sạch đôi giày hay đi nhất",
    d: "Đánh sạch vết bùn đất, lau đế giày và xếp ngay ngắn toàn bộ giày dép ở lối vào.",
    w: "Tạo ấn tượng chỉn chu từ bước chân đầu tiên và kéo dài tuổi thọ đồ dùng.",
    s: ["Lấy toàn bộ giày dép ra khỏi kệ để lau bụi kệ", "Đánh sạch và lau khô đôi giày sử dụng thường xuyên nhất", "Phân loại các đôi ít đi cất hộp hoặc lên tầng trên"],
    m: 15, df: "De", tg: ["giay-dep", "chinh-chu"]
  },
  {
    t: "Gộp toàn bộ cuộc gọi và tin nhắn xử lý vào hai khung giờ cố định",
    d: "Chỉ kiểm tra và trả lời tin nhắn công việc vào cuối buổi sáng và cuối buổi chiều.",
    w: "Xoá bỏ trạng thái phản ứng bị động liên tục suốt cả ngày.",
    s: ["Thông báo với nhóm làm việc khi cần gấp hãy gọi trực tiếp", "Đặt hai mốc giờ cố định trong lịch để mở hộp thư thoại/chat", "Xử lý dứt điểm toàn bộ tin nhắn trong mỗi khung 20 phút"],
    m: 30, df: "Kho", tg: ["batching", "hieu-suat"]
  },
  {
    t: "Sắp xếp lại tủ thuốc gia đình và bổ sung vật dụng sơ cứu cơ bản",
    d: "Kiểm tra hạn dùng thuốc hạ sốt, băng gạc, nước muối sinh lý trong nhà.",
    w: "Chủ động ứng phó an toàn khi có tình huống sức khoẻ đột xuất.",
    s: ["Đổ toàn bộ hộp thuốc ra khay sạch để kiểm tra hạn dùng", "Bỏ riêng thuốc quá hạn để tiêu huỷ đúng cách", "Ghi chú những món thiếu (băng cá nhân, nhiệt kế) để mua bù"],
    m: 15, df: "De", tg: ["gia-dinh", "an-toan"]
  },
  {
    t: "Áp dụng kỷ luật một chạm với mọi giấy tờ trong nhà",
    d: "Thu gom toàn bộ hoá đơn, giấy bảo hành, thư từ rải rác vào một bìa hồ sơ duy nhất.",
    w: "Không bao giờ phải cuống cuồng lục tung nhà cửa khi cần tìm giấy tờ quan trọng.",
    s: ["Đi một vòng thu thập tất cả giấy tờ rời trên bàn, tủ, kệ", "Bỏ ngay hoá đơn hết giá trị và giữ lại giấy bảo hành, hợp đồng", "Phân ngăn dán nhãn rõ ràng trong cặp tài liệu"],
    m: 30, df: "Vua", tg: ["ho-so", "ngan-nap"]
  },
  {
    t: "Kiểm soát hoàn toàn việc ăn vặt vô thức trong suốt một ngày",
    d: "Chỉ ăn đúng các bữa đã định, không nhấm nháp đồ ngọt hay snack khi đang làm việc.",
    w: "Rèn luyện cơ bắp tự chủ với cơn thèm tức thời và ổn định đường huyết.",
    s: ["Cất toàn bộ bánh kẹo ra khỏi tầm mắt trên bàn làm việc", "Chuẩn bị sẵn bình nước lọc hoặc trà thảo mộc không đường bên cạnh", "Mỗi khi thèm ăn vặt, uống một ngụm nước và đợi 10 phút"],
    m: 60, df: "Kho", tg: ["tu-chu", "dinh-duong"]
  },
  {
    t: "Đóng gói lại túi đi làm hoặc ba lô theo tiêu chuẩn tinh gọn",
    d: "Loại bỏ rác biên lai, bút hết mực và đồ nặng không cần thiết trong túi đeo hàng ngày.",
    w: "Giảm gánh nặng cho đôi vai và luôn tìm thấy chìa khoá trong 3 giây.",
    s: ["Dốc ngược toàn bộ đồ trong ba lô ra mặt sàn sạch", "Giữ lại đúng những món thực sự dùng trong tuần qua", "Sắp xếp đồ nặng sát lưng và đồ hay dùng vào ngăn ngoài"],
    m: 15, df: "De", tg: ["ba-lo", "toi-gian"]
  },
  {
    t: "Thực hành tổng kết tuần trong 20 phút yên tĩnh",
    d: "Nhìn lại những thắng lợi, bài học và điều cần bỏ bớt của 7 ngày gần nhất.",
    w: "Giúp cuộc sống đi theo quỹ đạo có chủ đích thay vì trôi qua theo quán tính.",
    s: ["Viết ra 3 điều tự hào nhất đã làm được trong tuần", "Ghi nhận 1 trở ngại lớn nhất và nguyên nhân gốc rễ", "Chọn 1 điều chỉnh nhỏ để tuần tới trơn tru hơn"],
    m: 30, df: "Vua", tg: ["review", "phat-trien"]
  },
  {
    t: "Thay ga trải giường và vỏ gối sạch thơm trước buổi tối",
    d: "Tháo bộ ga gối cũ đi giặt và thay bộ mới sạch sẽ, phẳng phiu.",
    w: "Mang lại cảm giác sảng khoái như nghỉ dưỡng và cải thiện vệ sinh da mặt.",
    s: ["Tháo toàn bộ vỏ gối, vỏ chăn và ga giường cho vào máy giặt", "Phủi bụi bề mặt nệm trước khi bọc ga mới", "Căng phẳng bốn góc ga và vỗ phồng gối"],
    m: 15, df: "De", tg: ["phong-ngu", "ve-sinh"]
  },
  {
    t: "Thử thách một ngày trọn vẹn không tiêu tiền cho đồ không thiết yếu",
    d: "Cam kết chi tiêu 0 đồng cho trà sữa, mua sắm online hay đồ ăn vặt ngẫu hứng.",
    w: "Tạo khoảng dừng nhận thức giữa ham muốn nhất thời và nhu cầu thực sự.",
    s: ["Mang theo bình nước và đồ ăn chuẩn bị sẵn từ nhà", "Không mở ứng dụng sàn thương mại điện tử suốt hôm nay", "Ghi số tiền bạn tiết kiệm được nhờ ngày không chi tiêu bốc đồng"],
    m: 60, df: "Vua", tg: ["ky-luat", "tiet-kiem"]
  },
  {
    t: "Chủ động dọn sạch hộp tin nhắn cũ và các nhóm chat rác",
    d: "Rời khỏi các nhóm chat không còn giá trị và lưu trữ các cuộc hội thoại đã kết thúc.",
    w: "Giảm sự phân tâm thị giác và giữ danh sách liên lạc gọn gàng, rõ ràng.",
    s: ["Rà soát danh sách nhóm chat trên Zalo hoặc Messenger", "Rời hoặc tắt thông báo vĩnh viễn các nhóm không liên quan", "Ghim 3 cuộc trò chuyện quan trọng nhất lên đầu"],
    m: 15, df: "De", tg: ["tin-nhan", "gon-gang"]
  },
  {
    t: "Rèn luyện thói quen giữ lời hứa nhỏ nhất với chính mình",
    d: "Chọn một cam kết nhỏ hôm nay (như đọc sách lúc 21h) và thực hiện đúng từng phút.",
    w: "Niềm tin bản thân được xây dựng từ việc giữ lời với chính mình khi không ai giám sát.",
    s: ["Đặt ra 1 hẹn cụ thể kèm giờ chính xác với bản thân", "Đặt báo thức trước 5 phút để chuyển trạng thái", "Bắt tay làm ngay khi chuông kêu mà không mặc cả thêm 5 phút"],
    m: 15, df: "Vua", tg: ["tu-tin", "cam-ket"]
  },
  {
    t: "Lau sạch gương soi, cửa kính phòng và tay nắm cửa",
    d: "Xử lý các vết ố mờ trên gương và tay nắm cửa bằng khăn sạch.",
    w: "Ánh sáng phản chiếu trong sạch giúp căn phòng trông rộng rãi và tươi mới hơn hẳn.",
    s: ["Xịt dung dịch lau kính hoặc nước pha giấm nhẹ lên bề mặt gương", "Lau theo đường chữ S bằng khăn khô không xơ", "Lau khử khuẩn các tay nắm cửa ra vào và công tắc đèn"],
    m: 15, df: "De", tg: ["nha-cua", "sach-se"]
  },
  {
    t: "Áp dụng kỹ thuật Pomodoro nghiêm ngặt cho một dự án lớn",
    d: "Hoàn thành đủ 4 chu kỳ làm việc tập trung 25 phút - nghỉ 5 phút liên tiếp.",
    w: "Biến những đầu việc khổng lồ đáng sợ thành các chặng chạy nước rút nhẹ nhàng.",
    s: ["Chia dự án thành 4 phần việc nhỏ tương ứng 4 phiên", "Bấm đồng hồ tập trung tuyệt đối không đứt quãng từng phiên", "Nghỉ giải lao thực sự rời khỏi màn hình trong 5 phút giữa mỗi phiên"],
    m: 60, df: "Kho", tg: ["pomodoro", "tap-trung"]
  },
  {
    t: "Sắp xếp lại danh bạ điện thoại và gắn thẻ tên rõ ràng",
    d: "Cập nhật họ tên đầy đủ, chức danh hoặc mối quan hệ cho các số lạ lưu sơ sài.",
    w: "Tránh tình huống bối rối không nhận ra người quen cũ khi họ gọi lại.",
    s: ["Tìm các số lưu tên tắt khó hiểu trong danh bạ", "Xoá các số dịch vụ cũ không còn hoạt động", "Bổ sung ghi chú nơi quen biết cho các liên hệ công việc"],
    m: 15, df: "De", tg: ["danh-ba", "chuyen-nghiep"]
  },
  {
    t: "Tạo quy trình kiểm tra cố định trước khi rời khỏi nhà hoặc văn phòng",
    d: "Đặt một checklist 4 món (Chìa khoá, Ví, Điện thoại, Tắt điện) và kiểm tra thành phản xạ.",
    w: "Chấm dứt tình trạng quên đồ, khoá cửa vội hay lo lắng đã tắt bếp chưa.",
    s: ["Viết checklist ngắn gọn dán bên trong cánh cửa chính", "Đặt một khay đựng đồ cố định ngay cạnh cửa", "Thực hiện chạm tay xác nhận từng món trước khi khép cửa"],
    m: 5, df: "De", tg: ["checklist", "an-tam"]
  },
  {
    t: "Thanh lọc toàn bộ ảnh chụp màn hình và ảnh mờ trong điện thoại",
    d: "Xoá bỏ hàng trăm bức ảnh chụp màn hình tạm thời và ảnh trùng góc làm đầy bộ nhớ.",
    w: "Giải phóng dung lượng máy và tìm lại những khoảnh khắc đẹp dễ dàng hơn.",
    s: ["Mở mục Ảnh chụp màn hình trong thư viện ảnh", "Chọn lọc xoá hết mã OTP cũ, ảnh meme lưu tạm và ảnh chụp lỗi", "Dọn sạch cả thư mục Đã xoá gần đây để giải phóng bộ nhớ thật"],
    m: 30, df: "Vua", tg: ["dien-thoai", "toi-gian"]
  },
  {
    t: "Thực hiện ngày 'Chậm mà Chắc': làm từng việc một không vội vã",
    d: "Chủ động giảm tốc độ đi lại, ăn uống và chuyển việc để giữ độ chính xác cao.",
    w: "Giảm sai sót ngớ ngẩn do hấp tấp và hạ nhịp căng thẳng của hệ thần kinh.",
    s: ["Hít thở 3 nhịp sâu trước khi chuyển sang nhiệm vụ mới", "Đọc lại tin nhắn hoặc email một lần trước khi bấm gửi", "Dành trọn 15 phút ngồi ăn không làm việc hay xem điện thoại"],
    m: 30, df: "Vua", tg: ["binh-tinh", "chat-luong"]
  },
  {
    t: "Làm gọn khu vực dây điện dưới gầm bàn làm việc",
    d: "Gỡ rối ổ cắm, dán nhãn đầu phích cắm và cố định gọn lên khay hoặc nẹp.",
    w: "Đảm bảo an toàn điện và loại bỏ cảnh mạng nhện dây điện gây khó chịu mắt.",
    s: ["Rút hết các phích cắm để gỡ rời từng sợi dây", "Dùng dây rút hoặc băng nhám bó gọn các dây đi cùng hướng", "Dán giấy ghi chú tên thiết bị lên từng phích cắm quan trọng"],
    m: 30, df: "Vua", tg: ["goc-lam-viec", "an-toan"]
  },
  {
    t: "Chủ động hoàn thiện một việc dang dở bị bỏ quên quá lâu",
    d: "Chọn một đầu việc đã làm được 70% từ tháng trước và giải quyết nốt 30% cuối.",
    w: "Giải toả cảm giác áy náy âm ỉ trong tâm trí và nhận thành quả xứng đáng.",
    s: ["Lục lại danh sách các dự án hoặc việc nhà bị bỏ lửng", "Liệt kê đúng 3 thao tác còn lại để đóng lại việc này", "Bắt tay thực hiện dứt điểm ngay trong hôm nay"],
    m: 60, df: "Kho", tg: ["hoan-tat", "dut-diem"]
  },
  {
    t: "Giữ âm lượng giọng nói điềm tĩnh suốt cả ngày kể cả khi kẹt xe hay trễ việc",
    d: "Quan sát cơn nóng nảy khi gặp sự cố giao thông hoặc lỗi đồng nghiệp để không phản ứng gắt.",
    w: "Làm chủ cảm xúc trong tình huống bất như ý là đỉnh cao của kỷ luật nội tâm.",
    s: ["Nhận biết sớm tín hiệu tim đập nhanh hoặc cau mày khi gặp bực dọc", "Đếm thầm từ 1 đến 5 trước khi cất lời phản hồi", "Nói rõ vấn đề bằng giọng bình thản thay vì quát tháo"],
    m: 60, df: "HuyenThoai", tg: ["kiem-che", "ban-linh"]
  },
  {
    t: "Đặt lịch bảo dưỡng định kỳ cho xe cộ hoặc đồ dùng thiết yếu",
    d: "Kiểm tra áp suất lốp, nhớt xe, lọc điều hoà và lên lịch bảo trì đúng hạn.",
    w: "Phòng bệnh hơn chữa bệnh, tiết kiệm chi phí sửa chữa lớn và đảm bảo an toàn.",
    s: ["Kiểm tra số km trên đồng hồ xe hoặc ngày vệ sinh máy lạnh lần cuối", "Kiểm tra lốp xe, phanh và đèn tín hiệu", "Đưa xe đi thay nhớt hoặc đặt lịch thợ bảo trì vào cuối tuần"],
    m: 30, df: "Vua", tg: ["bao-duong", "chu-dong"]
  },
  {
    t: "Đóng băng hoàn toàn các quyết định mua hàng trên 500 ngàn trong 72 giờ",
    d: "Áp dụng quy tắc chờ 3 ngày với bất kỳ món đồ không thiết yếu nào muốn mua hôm nay.",
    w: "Cắt đứt thói quen mua sắm theo cảm xúc và giữ vững kế hoạch tích luỹ.",
    s: ["Thêm món đồ bạn đang thích vào danh sách chờ thay vì bấm thanh toán", "Ghi rõ ngày giờ thêm vào ghi chú điện thoại", "Kiểm tra lại sau 72 giờ xem bạn có còn thực sự cần nó không"],
    m: 5, df: "De", tg: ["tiet-kiem", "chong-boc-dong"]
  },
  {
    t: "Thiết lập môi trường làm việc không có điểm yếu gây xao nhãng",
    d: "Chặn trang web tin tức, chuẩn bị sẵn nước uống và đặt tai nghe chống ồn trước khi làm.",
    w: "Môi trường thiết kế đúng sẽ kéo bạn vào trạng thái tập trung tự động không cần gồng sức.",
    s: ["Cài tiện ích chặn các trang web hay lướt trong giờ làm", "Đặt sẵn bình nước và sổ tay ngay bên cạnh bàn phím", "Bật danh sách nhạc không lời nhẹ nhàng để cắt tạp âm"],
    m: 15, df: "De", tg: ["moi-truong", "tap-trung"]
  },
  {
    t: "Tự thưởng cho bản thân một khung giờ hoàn toàn không trách nhiệm",
    d: "Hoàn thành hết việc cần làm trước tối để tận hưởng 1 giờ nghỉ ngơi không tội lỗi.",
    w: "Kỷ luật bền vững không phải là làm việc kiệt sức mà là biết làm hết mình và nghỉ trọn vẹn.",
    s: ["Khoanh vùng các việc bắt buộc xong trước 19 giờ tối", "Dứt khoát đóng máy tính đúng giờ hẹn", "Làm một việc thư giãn thuần tuý mà không nghĩ tới công việc"],
    m: 60, df: "Vua", tg: ["can-bang", "thu-gian"]
  },
  {
    t: "Kiểm tra lại tư thế đứng, dáng đi trước gương để chỉnh sự ngay ngắn",
    d: "Tập mở vai, giữ đầu thẳng và bước đi vững chãi không cúi gằm nhìn điện thoại.",
    w: "Thay đổi dáng đứng giúp tăng hormone tự tin và cải thiện ấn tượng với người đối diện.",
    s: ["Đứng tựa lưng vào tường 2 phút để cảm nhận trục cột sống thẳng", "Chú ý không vừa đi bộ vừa dán mắt vào màn hình điện thoại", "Luyện dáng đi thả lỏng vai nhưng nhịp bước dứt khoát suốt hôm nay"],
    m: 15, df: "De", tg: ["phong-thai", "suc-khoe"]
  },
  {
    t: "Tổng hợp toàn bộ ghi chú rời rạc vào một hệ thống duy nhất",
    d: "Gom các mảnh giấy nhớ, ghi chú trên điện thoại và file nháp về một sổ hoặc app chính.",
    w: "Chấm dứt cảnh thất lạc ý tưởng hay quên mật khẩu ghi ở đâu.",
    s: ["Thu thập các mẩu giấy ghi chú và note đang mở trên máy", "Phân loại nhanh thành: Ý tưởng, Việc cần làm, Kiến thức", "Xoá bỏ các bản ghi chú cũ không còn giá trị"],
    m: 30, df: "Vua", tg: ["ghi-chu", "he-thong"]
  },
  {
    t: "Thực hành nói thẳng và đúng trọng tâm trong mọi cuộc trao đổi",
    d: "Trình bày kết luận trước, lý do sau và bỏ qua các câu rào đón dài dòng.",
    w: "Tiết kiệm thời gian cho người nghe và nâng cao hiệu quả truyền đạt thông điệp.",
    s: ["Ghi nháp ý chính trong 1 câu trước khi gửi tin nhắn công việc", "Đưa ra đề xuất giải pháp kèm theo khi báo cáo vấn đề", "Cắt bỏ ít nhất 30% số chữ thừa trong email gửi đi hôm nay"],
    m: 15, df: "Vua", tg: ["hieu-qua", "giao-tiep"]
  },
  {
    t: "Sắp xếp lại ngăn kéo tủ đồ lót và tất vớ gọn gàng theo ô",
    d: "Cuộn tròn hoặc gấp đứng kiểu KonMari để nhìn thấy toàn bộ đồ chỉ trong một cái liếc mắt.",
    w: "Tạo cảm giác ngăn nắp tinh tế ngay cả ở những góc khuất không ai nhìn thấy.",
    s: ["Đổ toàn bộ tất và đồ lót ra giường để loại bỏ chiếc rách hoặc giãn chun", "Ghép đôi chuẩn từng chiếc tất", "Xếp đứng thành hàng thẳng tắp trong ngăn tủ"],
    m: 15, df: "De", tg: ["tu-do", "ngan-nap"]
  },
  {
    t: "Làm sạch lịch sử trình duyệt, cache và gỡ bỏ tiện ích mở rộng thừa",
    d: "Tinh gọn trình duyệt web để máy chạy nhẹ hơn và bảo mật thông tin duyệt web.",
    w: "Giảm ngốn RAM và hạn chế rò rỉ dữ liệu từ các extension không rõ nguồn gốc.",
    s: ["Kiểm tra danh sách tiện ích mở rộng đang cài trên trình duyệt", "Gỡ bỏ các extension lâu không dùng hoặc không rõ tác giả", "Xoá tệp tin đệm cũ và đóng các nhóm tab tồn từ tuần trước"],
    m: 15, df: "De", tg: ["trinh-duyet", "toi-uu"]
  },
  {
    t: "Dậy sớm hơn giờ thường lệ một chút để đón bình minh tĩnh lặng",
    d: "Bước ra khỏi giường ngay chuông đầu tiên để có khoảng thời gian yên bình trước khi phố xá ồn ào.",
    w: "Mang lại lợi thế tinh thần cực lớn và thời gian vàng cho bản thân.",
    s: ["Đi ngủ sớm hơn vào đêm trước để đảm bảo vẫn ngủ đủ giấc", "Không bấm nút Báo lại khi chuông reo", "Ra ban công hoặc mở cửa sổ hít thở khí trời sớm trong 5 phút"],
    m: 30, df: "Kho", tg: ["day-som", "ky-luat"]
  },
  {
    t: "Giữ cam kết hoàn thành nhiệm vụ ngay cả khi không có cảm hứng",
    d: "Thực hiện công việc theo lịch đã định bất chấp cảm giác lười biếng hay buồn chán.",
    w: "Động lực đến rồi đi, nhưng kỷ luật giúp bạn đi tới đích trong những ngày mưa gió.",
    s: ["Nhận diện tiếng nói trì hoãn 'để mai làm'", "Cam kết chỉ bắt đầu làm thử trong 5 phút đầu tiên", "Tiếp tục duy trì đà hành động cho tới khi xong mục tiêu"],
    m: 30, df: "Kho", tg: ["ban-linh", "chong-tri-hoan"]
  },
  {
    t: "Kiểm tra và sắp xếp lại tủ sách hoặc góc đọc theo chủ đề",
    d: "Phủi bụi giá sách và xếp sách đang đọc ra vị trí dễ với tay nhất.",
    w: "Khơi gợi cảm hứng đọc sách và trân trọng tri thức bạn đang sở hữu.",
    s: ["Lấy sách ra lau bụi mặt kệ gỗ", "Xếp riêng sách đã đọc, sách đang đọc và sách sắp đọc", "Đặt một cuốn sách muốn đọc tiếp theo ngay đầu giường"],
    m: 30, df: "Vua", tg: ["sach", "khong-gian"]
  },
  {
    t: "Thực hiện một ngày không nói dối dù là lời nói dối vô hại",
    d: "Giữ sự trung thực tuyệt đối trong mọi lời giải thích, hứa hẹn và báo cáo hôm nay.",
    w: "Xây dựng sự thanh thản trong tâm hồn và sự tin cậy tuyệt đối từ người xung quanh.",
    s: ["Nếu trễ hẹn hoặc sai sót, nhận trách nhiệm thẳng thắn không bịa lý do", "Không phóng đại câu chuyện để lấy lòng người nghe", "Cảm nhận sự nhẹ nhõm khi không phải nhớ lời nói dối nào"],
    m: 60, df: "HuyenThoai", tg: ["trung-thuc", "dao-duc"]
  },
  {
    t: "Vệ sinh bộ lọc điều hoà hoặc quạt máy trong phòng",
    d: "Tháo lưới lọc bụi ra rửa sạch và phơi khô để luồng gió trong lành hơn.",
    w: "Bảo vệ hệ hô hấp, giảm tiếng ồn và tiết kiệm điện năng rõ rệt.",
    s: ["Ngắt nguồn điện quạt hoặc máy lạnh để đảm bảo an toàn", "Tháo lưới lọc hoặc lồng quạt rửa sạch lớp bụi bám", "Lau khô hoàn toàn rồi lắp lại đúng khớp"],
    m: 30, df: "Vua", tg: ["nha-cua", "suc-khoe"]
  },
  {
    t: "Tạo bộ mẫu câu trả lời nhanh cho các việc lặp đi lặp lại",
    d: "Soạn sẵn template cho các email, tin nhắn hoặc báo cáo bạn thường phải gõ lại hàng tuần.",
    w: "Tiết kiệm hàng giờ gõ phím lặp lại và đảm bảo thông tin không bị thiếu sót.",
    s: ["Tìm 3 nội dung bạn gõ lại nhiều nhất trong tháng qua", "Viết một bản mẫu chuẩn mực, lịch sự và đầy đủ ý", "Lưu vào trình ghi chú nhanh hoặc phím tắt gõ văn bản"],
    m: 15, df: "De", tg: ["tu-dong-hoa", "nang-suat"]
  },
  {
    t: "Khôi phục lại thói quen bị đứt quãng suốt thời gian qua",
    d: "Chọn một thói quen tốt bạn từng làm rồi bỏ dở và khởi động lại ngay hôm nay với mức dễ.",
    w: "Phá vỡ tâm lý 'đã lỡ bỏ rồi thì bỏ luôn' để quay lại đường ray.",
    s: ["Xác định 1 thói quen tốt bạn muốn lấy lại nhất", "Giảm ngưỡng thực hiện xuống mức siêu dễ để không ngại bắt đầu", "Hoàn thành ngay hôm nay và đánh dấu ngày đầu tiên trở lại"],
    m: 15, df: "Vua", tg: ["thoi-quen", "kien-tri"]
  },
  {
    t: "Thu gom toàn bộ rác tái chế và pin cũ để xử lý đúng nơi",
    d: "Phân loại chai nhựa, lon kim loại, giấy bìa và pin hỏng khỏi rác thải sinh hoạt thường.",
    w: "Thể hiện trách nhiệm văn minh với môi trường sống xung quanh.",
    s: ["Tìm các cục pin hết điện và đồ điện tử hỏng trong ngăn kéo", "Rửa sơ chai nhựa, xếp phẳng hộp giấy carton", "Đem bỏ tại điểm thu gom tái chế hoặc thùng rác phân loại gần nhất"],
    m: 15, df: "De", tg: ["moi-truong", "trach-nhiem"]
  },
  {
    t: "Giữ bàn ăn hoàn toàn sạch sẽ sau mỗi bữa và lau lại bằng khăn ấm",
    d: "Không để giấy ăn, vỏ tăm hay vết nước trên bàn sau khi gia đình dùng bữa.",
    w: "Nuôi dưỡng không khí gia đình văn minh và tôn trọng công sức người nấu ăn.",
    s: ["Dọn sạch đĩa thức ăn và lau vụn thức ăn trên bàn", "Dùng khăn sạch thấm nước lau kỹ mặt bàn", "Đẩy gọn ghế vào đúng vị trí xung quanh bàn"],
    m: 5, df: "De", tg: ["gia-dinh", "ngan-nap"]
  },
  {
    t: "Đo lường kết quả công việc bằng sản phẩm đầu ra thay vì số giờ ngồi",
    d: "Ngừng đánh giá ngày làm việc theo độ mệt mỏi, chỉ chấm điểm dựa trên đầu việc hoàn tất.",
    w: "Loại bỏ bệnh bận rộn giả và hướng toàn bộ năng lượng vào giá trị thực.",
    s: ["Viết rõ định nghĩa 'Xong' cho nhiệm vụ hôm nay trước khi làm", "Loại bỏ các bước trang trí hình thức không tạo thêm giá trị", "Kiểm chứng sản phẩm cuối cùng trước khi kết thúc ngày làm việc"],
    m: 30, df: "Vua", tg: ["hieu-suat", "ket-qua"]
  },
  {
    t: "Kiểm tra lại toàn bộ giấy tờ tuỳ thân và hạn sử dụng thẻ",
    d: "Xem hạn hộ chiếu, căn cước, bằng lái xe, bảo hiểm y tế để không bị động khi cần.",
    w: "Tránh những rắc rối pháp lý hoặc lỡ chuyến đi vì giấy tờ hết hạn bất ngờ.",
    s: ["Mở ví và hộp đựng giấy tờ tuỳ thân để kiểm tra từng loại", "Chụp ảnh rõ nét mặt trước sau lưu vào thư mục bảo mật riêng", "Ghi lịch nhắc trước 60 ngày cho giấy tờ nào sắp hết hạn"],
    m: 15, df: "De", tg: ["giay-to", "chu-dong"]
  },
  {
    t: "Thực hành kỹ thuật 'Chờ 10 phút' trước mọi cám dỗ trì hoãn",
    d: "Mỗi khi muốn bỏ dở việc để lướt điện thoại, hãy cố làm thêm đúng 10 phút nữa.",
    w: "Đa số cơn chán nản chỉ kéo dài vài phút đầu; vượt qua được là bạn vào guồng ngay.",
    s: ["Đặt một đồng hồ đếm ngược 10 phút bên cạnh", "Tự nhủ: hết 10 phút này nếu vẫn muốn nghỉ thì mới nghỉ", "Tập trung giải quyết tiếp phần việc trước mắt"],
    m: 15, df: "Vua", tg: ["ky-luat", "chong-tri-hoan"]
  },
  {
    t: "Lau dọn sạch sẽ bên trong xe máy hoặc ô tô cá nhân",
    d: "Dọn rác trong cốp xe, hộc cửa, lau sạch kính chiếu hậu và bảng đồng hồ.",
    w: "Mang lại hành trình di chuyển thoải mái, sạch sẽ và an toàn tầm nhìn.",
    s: ["Lấy hết chai nước rỗng, vé xe cũ và áo mưa ướt ra phơi/vứt", "Lau sạch mặt gương chiếu hậu, đèn xe và kính chắn gió", "Kiểm tra lại áo mưa, mũ bảo hiểm và giấy tờ xe gọn gàng"],
    m: 15, df: "De", tg: ["xe-co", "sach-se"]
  },
  {
    t: "Tập trung lắng nghe trọn vẹn trong cuộc họp không làm việc riêng",
    d: "Gấp máy tính hoặc tắt chat khi tham gia họp để đóng góp chất lượng và kết thúc sớm.",
    w: "Giảm tình trạng họp hành lê thê và tôn trọng thời gian của cả tập thể.",
    s: ["Đọc trước nội dung chương trình họp trong 3 phút", "Chỉ dùng giấy bút ghi chép các đầu việc chốt lại", "Xác nhận rõ người chịu trách nhiệm và thời hạn trước khi rời phòng"],
    m: 30, df: "Vua", tg: ["hop-hanh", "tap-trung"]
  },
  {
    t: "Đổi mới vị trí hoặc ánh sáng góc làm việc để tăng hứng khởi",
    d: "Xoay lại hướng bàn, thêm một chiếc đèn bàn ánh sáng ấm hoặc chậu cây xanh nhỏ.",
    w: "Kích thích não bộ làm mới năng lượng mà không cần chi tiêu tốn kém.",
    s: ["Dọn trống mặt bàn và thử đổi vị trí đèn chiếu sáng tránh chói mắt", "Thêm một chậu cây nhỏ hoặc khung ảnh truyền cảm hứng", "Kiểm tra lại cảm giác thoải mái khi ngồi vào vị trí mới"],
    m: 30, df: "Vua", tg: ["khong-gian", "cam-hung"]
  },
  {
    t: "Dành trọn buổi tối làm việc không gian yên tĩnh chuẩn bị cho dự án cá nhân",
    d: "Đầu tư một tối nghiêm túc cho ước mơ riêng (học nghề, viết sách, khởi nghiệp nhỏ).",
    w: "Chuyển từ người chỉ chạy theo việc của người khác sang người kiến tạo tương lai mình.",
    s: ["Xác định 1 dự án cá nhân bạn ấp ủ đã lâu", "Tắt toàn bộ thiết bị gây nhiễu trong tối thiểu 1 giờ buổi tối", "Hoàn thành một bước tiến cụ thể nhìn thấy được của dự án đó"],
    m: 60, df: "Kho", tg: ["du-an-ca-nhan", "tuong-lai"]
  },
  {
    t: "Tổng vệ sinh nhà tắm sáng bóng không một vết ố",
    d: "Cọ rửa bồn rửa mặt, vòi sen, sàn nhà tắm và thay khăn tắm sạch.",
    w: "Không gian phòng tắm sạch sẽ giúp thư giãn tinh thần cực tốt mỗi sáng và tối.",
    s: ["Dọn hết chai lọ rỗng và sắp gọn dầu gội sữa tắm lên kệ", "Cọ sạch gương, bồn rửa và mặt sàn chống trơn trượt", "Thay khăn mặt, khăn tắm mới thơm tho"],
    m: 30, df: "Vua", tg: ["nha-cua", "ve-sinh"]
  },
  {
    t: "Thực hiện chế độ 'Không đường bổ sung' trong suốt 24 giờ",
    d: "Tránh hoàn toàn nước ngọt, trà sữa, bánh ngọt và kẹo trong ngày hôm nay.",
    w: "Kiểm chứng mức độ lệ thuộc vào vị ngọt và giữ năng lượng ổn định không sụt giảm buổi chiều.",
    s: ["Đọc nhãn thành phần đồ uống trước khi mua", "Chọn nước lọc, trà mộc hoặc cà phê đen không đường", "Nếu thèm ngọt, ăn một phần trái cây tươi nguyên quả"],
    m: 60, df: "Kho", tg: ["ky-luat", "suc-khoe"]
  },
  {
    t: "Chủ động đánh giá và cải tiến một thao tác lặp đi lặp lại mỗi ngày",
    d: "Quan sát một việc bạn làm mỗi ngày (pha cà phê, xuất báo cáo) để rút ngắn thời gian đi nửa.",
    w: "Tư duy Kaizen cải tiến liên tục tạo ra sự vượt trội âm thầm qua năm tháng.",
    s: ["Quan sát bước nào đang tốn nhiều thao tác thừa nhất", "Sắp xếp lại vị trí dụng cụ hoặc tạo shortcut tự động", "Thử nghiệm quy trình mới và ghi lại thời gian tiết kiệm được"],
    m: 15, df: "Vua", tg: ["kaizen", "toi-uu"]
  },
  {
    t: "Ngừng kiểm tra tin tức tiêu cực hoặc drama mạng xã hội cả ngày",
    d: "Cố tình bỏ qua mọi tin giật gân, tranh cãi trên mạng để giữ đầu óc tinh khiết.",
    w: "Bảo vệ sức khoẻ tinh thần khỏi sự lo âu nhân tạo và giận dữ vô ích.",
    s: ["Tạm ẩn hoặc bỏ theo dõi các trang chuyên đăng tin sốc, thị phi", "Không bấm vào phần bình luận tranh cãi dưới các bài đăng", "Dành thời gian đó đọc một bài viết chuyên môn sâu sắc"],
    m: 60, df: "Vua", tg: ["tam-tri", "cai-tin-rac"]
  },
  {
    t: "Sắp xếp lại ngăn tủ lạnh và tủ khô theo nguyên tắc nhập trước xuất trước",
    d: "Đưa đồ cũ ra trước, đồ mới mua vào sau để không món nào bị quá hạn trong góc tối.",
    w: "Giảm lãng phí tiền bạc và giữ căn bếp luôn vận hành gọn gàng như nhà hàng.",
    s: ["Kiểm tra hạn sử dụng các gói gia vị, đồ khô trên kệ bếp", "Đưa các gói sắp hết hạn lên hàng đầu tiên", "Ghi danh sách món cần tiêu thụ trong tuần này dán lên cửa tủ"],
    m: 15, df: "De", tg: ["nha-bep", "quan-ly"]
  },
  {
    t: "Thực hành hoàn thành công việc sớm hơn deadline một ngày",
    d: "Tự đặt hạn chót cá nhân sớm hơn hạn giao chính thức để có thời gian rà soát chất lượng.",
    w: "Xoá bỏ stress chạy nước rút phút chót và tạo ấn tượng chuyên nghiệp vượt trội.",
    s: ["Kiểm tra các hạn chót trong tuần này và kéo lùi lại sớm 24 giờ", "Tập trung đẩy tiến độ cho đầu việc gần nhất", "Dành 15 phút cuối kiểm tra lại lỗi chính tả và định dạng sản phẩm"],
    m: 60, df: "Kho", tg: ["deadline", "chuyen-nghiep"]
  },
  {
    t: "Lau sạch quạt trần hoặc chụp đèn ngủ bám bụi lâu ngày",
    d: "Làm sạch lớp bụi mịn trên các thiết bị chiếu sáng và làm mát trên cao.",
    w: "Ánh sáng phòng sáng rõ hơn và không khí luân chuyển không mang theo bụi bẩn.",
    s: ["Dùng ghế chắc chắn hoặc cây lau dài có bọc khăn mềm", "Lau từng cánh quạt hoặc chao đèn nhẹ nhàng tránh rơi bụi xuống giường", "Quét dọn lại sàn phòng sau khi lau xong"],
    m: 15, df: "De", tg: ["ve-sinh", "nha-cua"]
  },
  {
    t: "Thiết lập chế độ màn hình xám (Grayscale) cho điện thoại vào buổi tối",
    d: "Chuyển màn hình sang trắng đen từ 21 giờ để giảm sức hút gây nghiện của màu sắc rực rỡ.",
    w: "Màn hình mất màu sắc hấp dẫn giúp bạn chán cầm điện thoại và dễ đi ngủ hơn hẳn.",
    s: ["Vào phần Trợ năng trên điện thoại bật Bộ lọc màu thang độ xám", "Cài phím tắt bật/tắt nhanh bằng cách bấm nút nguồn 3 lần", "Trải nghiệm dùng điện thoại trắng đen trong trọn buổi tối"],
    m: 15, df: "Vua", tg: ["cai-dien-thoai", "giac-ngu"]
  },
  {
    t: "Kiểm tra lại các cam kết dang dở với người khác và chủ động cập nhật tiến độ",
    d: "Nhắn tin chủ động báo tình hình cho những người đang chờ kết quả từ bạn.",
    w: "Xây dựng lòng tin vững chắc — người khác luôn yên tâm khi làm việc cùng bạn.",
    s: ["Nhớ lại xem có ai đang đợi phản hồi hoặc tài liệu của bạn không", "Gửi tin nhắn ngắn gọn cập nhật phần đã làm và mốc giờ hoàn thành", "Ưu tiên giải quyết dứt điểm phần việc đã hứa sớm nhất"],
    m: 15, df: "Vua", tg: ["trach-nhiem", "uy-tin"]
  },
  {
    t: "Tạo thói quen uống nước đúng giờ theo chu kỳ ngày làm việc",
    d: "Đặt cốc nước lớn trước mặt và duy trì uống đều đặn không đợi đến lúc khát khô cổ.",
    w: "Chống mệt mỏi giả, giữ tỉnh táo và bảo vệ thận hiệu quả.",
    s: ["Rót đầy một bình nước sạch đặt ngay trong tầm mắt", "Uống một ngụm mỗi khi hoàn thành một việc nhỏ hoặc đứng dậy", "Kiểm tra lượng nước đã uống vào cuối ngày"],
    m: 5, df: "De", tg: ["thoi-quen", "suc-khoe"]
  },
  {
    t: "Phân loại lại toàn bộ tủ quần áo theo tần suất mặc và màu sắc",
    d: "Treo gọn áo sơ mi/váy, gấp đều áo thun để sáng nào cũng chọn đồ trong 30 giây.",
    w: "Giảm stress chọn đồ buổi sáng và nhận ra mình đang có nhiều đồ đẹp hơn mình nghĩ.",
    s: ["Tách riêng đồ mặc nhà, đồ đi làm và đồ thể thao", "Treo cùng chiều toàn bộ móc áo trong tủ", "Xếp chuyển màu từ sáng tới tối để dễ nhìn"],
    m: 30, df: "Vua", tg: ["tu-do", "ngan-nap"]
  },
  {
    t: "Hoàn thành thử thách 'Giờ Vàng Không Gián Đoạn' ngay đầu ngày",
    d: "Dành 60 phút đầu tiên của giờ làm việc cho mục tiêu số một mà không mở email hay chat.",
    w: "Kiến tạo năng suất bùng nổ trước khi thế giới bắt đầu kéo bạn vào việc của họ.",
    s: ["Chuẩn bị sẵn đề mục từ tối hôm trước", "Đóng toàn bộ ứng dụng liên lạc trong 60 phút đầu", "Chạm tay vào việc ngay phút đầu tiên ngồi vào bàn"],
    m: 60, df: "Kho", tg: ["deep-work", "ky-luat"]
  },
  {
    t: "Chủ động dọn dẹp khu vực sinh hoạt chung dù không phải lượt của mình",
    d: "Quét dọn phòng khách, đổ rác chung hoặc sắp xếp gọn khu bếp cho gia đình/bạn cùng phòng.",
    w: "Kỷ luật phục vụ âm thầm tạo nên phẩm chất lãnh đạo và sự hoà thuận.",
    s: ["Quan sát xem góc chung nào đang bừa bộn nhất", "Âm thầm dọn sạch gọn gàng mà không kể công", "Tận hưởng không gian thoáng đãng cho cả tập thể"],
    m: 15, df: "De", tg: ["gia-dinh", "trach-nhiem"]
  },
  {
    t: "Đặt tên chuẩn và gắn ngày tháng cho toàn bộ thư mục dự án hiện tại",
    d: "Đặt lại tên các file đang bị ghi là 'Final_final_v2' theo cấu trúc ngày-tên-phiên bản.",
    w: "Chấm dứt thảm hoạ gửi nhầm phiên bản cũ và dễ dàng tìm lại tài liệu nhiều năm sau.",
    s: ["Chọn một thư mục công việc hay học tập đang lộn xộn", "Áp dụng quy chuẩn tên YYYY-MM-DD_TenTaiLieu_v1", "Đẩy các bản nháp cũ vào thư mục Archive"],
    m: 15, df: "De", tg: ["luu-tru", "chuyen-nghiep"]
  },
  {
    t: "Tập kiểm soát hơi thở và thái độ khi gặp sự cố kỹ thuật hoặc mất mạng",
    d: "Thay vì bực bội đập bàn, bình tĩnh chuyển sang việc offline đã dự phòng sẵn.",
    w: "Không để sự cố ngoại cảnh phá hỏng cả buổi làm việc hiệu quả.",
    s: ["Chuẩn bị sẵn một danh sách 'Việc làm khi không có mạng'", "Khi gặp sự cố, bình tĩnh kiểm tra nguyên nhân một lần", "Chuyển ngay sang đọc sách hoặc viết kế hoạch trên giấy trong lúc chờ"],
    m: 15, df: "Vua", tg: ["ung-pho", "binh-tinh"]
  },
  {
    t: "Thực hiện ngày 'Hành động trước, hoàn hảo sau' với việc hay cầu toàn",
    d: "Hoàn thành bản nháp đầu tiên thật nhanh cho một việc bạn cứ sửa mãi chưa dám tung ra.",
    w: "Sự hoàn hảo giả tạo là vỏ bọc tinh vi nhất của nỗi sợ và sự trì hoãn.",
    s: ["Chọn 1 bài viết, dự án hoặc ý tưởng bạn cứ chần chừ mãi", "Tự cho phép bản nháp đầu tiên được phép 'chưa hoàn hảo'", "Hoàn thiện bộ khung thô và gửi hoặc lưu hoàn tất trước cuối ngày"],
    m: 30, df: "Kho", tg: ["chong-cau-toan", "hanh-dong"]
  },
  {
    t: "Giữ toàn bộ bề mặt sàn nhà thông thoáng không vướng đồ đạc",
    d: "Nhặt hết hộp giấy, túi nilon, dây sạc hay quần áo vứt trên sàn phòng.",
    w: "Mặt sàn thoáng rộng giúp năng lượng lưu thông, dễ quét lau và giảm cảm giác bí bách.",
    s: ["Đi kiểm tra dọc theo chân tường và gầm giường", "Đưa mọi vật dụng lên đúng kệ hoặc bỏ vào giỏ đồ giặt", "Quét sạch bụi và lau thoáng một lượt mặt sàn"],
    m: 15, df: "De", tg: ["nha-cua", "thoang-dang"]
  },
  {
    t: "Tắt hết màn hình điện tử trước giờ ngủ đúng một tiếng đồng hồ",
    d: "Ngưng hoàn toàn tivi, laptop và điện thoại trong 60 phút cuối ngày.",
    w: "Ánh sáng xanh ức chế melatonin; tắt màn hình sớm giúp bạn ngủ ngon như trẻ nhỏ.",
    s: ["Đặt báo thức 'Giờ hạ màn' trước giờ ngủ 1 tiếng", "Chốt hết tin nhắn công việc trước mốc giờ này", "Dùng 1 tiếng cuối để tắm ấm, giãn cơ và đọc sách giấy"],
    m: 60, df: "Kho", tg: ["giac-ngu", "ky-luat"]
  },
  {
    t: "Kiểm tra lại toàn bộ tài khoản mạng xã hội và tăng cường quyền riêng tư",
    d: "Ẩn thông tin nhạy cảm công khai, rà soát thiết bị đang đăng nhập và thu hồi app lạ.",
    w: "Giảm thiểu rủi ro lộ thông tin cá nhân và bị mạo danh lừa đảo.",
    s: ["Vào phần Cài đặt bảo mật của Facebook, Google kiểm tra thiết bị đã đăng nhập", "Đăng xuất khỏi các thiết bị cũ hoặc công cộng không nhận ra", "Thu hồi quyền truy cập của các app trò chơi hoặc bên thứ ba cũ"],
    m: 15, df: "Vua", tg: ["bao-mat", "rieng-tu"]
  },
  {
    t: "Chủ động dọn sạch hộp thư rác và danh sách theo dõi vô bổ",
    d: "Huỷ theo dõi 20 tài khoản hoặc trang gây tự ti, ganh tị hay lãng phí thời gian.",
    w: "Thanh lọc bảng tin mạng xã hội để nó trở thành nguồn cảm hứng tích cực thật sự.",
    s: ["Cuộn qua danh sách đang theo dõi trên mạng xã hội hay dùng nhất", "Mạnh dạn bấm bỏ theo dõi những kênh tạo cảm xúc tiêu cực", "Giữ lại hoặc thêm những kênh giáo dục, nghệ thuật lành mạnh"],
    m: 15, df: "De", tg: ["thanh-loc", "tam-tri"]
  },
  {
    t: "Thực hành nói ít đi và lắng nghe gấp đôi trong mọi cuộc trò chuyện hôm nay",
    d: "Chờ người khác nói hết câu, đếm 2 giây rồi mới phản hồi và không ngắt lời.",
    w: "Rèn kỷ luật cái tôi và thu nhận được nhiều thông tin giá trị hơn.",
    s: ["Đặt mục tiêu kiềm chế thôi thúc nhảy vào kể chuyện của mình", "Đặt ít nhất một câu hỏi mở để đào sâu ý người đối diện", "Ghi nhận cảm giác bình tĩnh khi giữ nhịp trò chuyện chậm rãi"],
    m: 30, df: "Vua", tg: ["lang-nghe", "ky-luat"]
  },
  {
    t: "Đánh giá và dọn dẹp lại ví tiền hoặc túi đựng thẻ thật ngăn nắp",
    d: "Lấy hết biên lai nhàu nát, thẻ hết hạn ra khỏi ví và vuốt thẳng tiền giấy.",
    w: "Thể hiện sự tôn trọng với đồng tiền và giúp bạn kiểm soát chính xác tiền mặt đang có.",
    s: ["Lấy toàn bộ mọi thứ trong ví đặt lên mặt bàn", "Vứt bỏ hoá đơn cũ, thẻ tích điểm đã hết hạn", "Xếp tiền ngay ngắn theo mệnh giá và đặt đúng ngăn thẻ cần thiết"],
    m: 5, df: "De", tg: ["vi-tien", "ngan-nap"]
  },
  {
    t: "Hoàn thành một ngày làm việc hoàn hảo theo lịch phân khối thời gian (Time-blocking)",
    d: "Vẽ rõ từng ô thời gian cho từng nhiệm vụ trong ngày và tuân thủ sát khung giờ đó.",
    w: "Biến danh sách việc dài vô tận thành bản đồ hành động thực tế có giờ bắt đầu và kết thúc.",
    s: ["Liệt kê các việc hôm nay và ước lượng phút cho từng việc", "Gán từng việc vào khung giờ cụ thể trên lịch", "Chuyển việc đúng khi hết khối giờ để giữ tổng thể tiến độ"],
    m: 60, df: "HuyenThoai", tg: ["time-blocking", "hieu-suat"]
  },
  {
    t: "Kiểm tra lại hộp dụng cụ sửa chữa cơ bản trong nhà",
    d: "Tìm tua vít, kìm, băng keo điện, keo dán và gom chung vào một hộp gọn gàng.",
    w: "Xử lý được ngay các hỏng hóc lặt vặt trong nhà mà không phải gọi thợ hay chạy đi mua vội.",
    s: ["Tìm các dụng cụ sửa chữa đang để rải rác nhiều nơi", "Kiểm tra pin đèn pin hoặc thay lưỡi dao rọc giấy bị cùn", "Xếp tất cả vào một hộp nhựa chắc chắn đặt nơi dễ lấy"],
    m: 15, df: "De", tg: ["nha-cua", "sua-chua"]
  },
  {
    t: "Chủ động đứng dậy đi lại vươn vai sau mỗi một tiếng ngồi làm việc",
    d: "Không để bản thân ngồi dính chặt vào ghế liên tục quá 60 phút bất cứ lần nào hôm nay.",
    w: "Kích thích tuần hoàn máu, bảo vệ cột sống và phục hồi sự tỉnh táo cho não.",
    s: ["Đặt bộ hẹn giờ lặp lại mỗi 55 phút trên đồng hồ hoặc máy tính", "Đứng dậy đi rót nước, xoay cổ vai và nhìn ra xa 20 giây", "Ghi nhận tinh thần sảng khoái vào cuối buổi chiều không còn uể oải"],
    m: 15, df: "De", tg: ["van-dong", "suc-khoe"]
  },
  {
    t: "Tập trung hoàn thành trọn vẹn một thói quen mới liên tục từ sáng tới tối",
    d: "Chọn một quy tắc nhỏ (ví dụ: không chửi thề, không gù lưng, không lướt mạng trong thang máy) và giữ suốt ngày.",
    w: "Rèn luyện khả năng tỉnh thức và làm chủ hành vi tự động của bản thân.",
    s: ["Chọn duy nhất một hành vi muốn sửa hoặc muốn xây dựng", "Đặt màn hình khoá điện thoại nhắc nhở quy tắc đó", "Tự chấm điểm trung thực vào cuối ngày trước khi đi ngủ"],
    m: 30, df: "Vua", tg: ["tu-chu", "tinh-thuc"]
  },
  {
    t: "Sắp xếp lại bàn trang điểm hoặc kệ đồ chăm sóc cá nhân trong nhà tắm",
    d: "Lau sạch bụi các chai lọ mỹ phẩm, vứt bỏ lọ cạn đáy hoặc hết hạn sử dụng.",
    w: "Bảo vệ làn da khỏi sản phẩm biến chất và tiết kiệm thời gian mỗi sáng.",
    s: ["Kiểm tra biểu tượng hạn mở nắp trên từng chai lọ", "Lau sạch cổ chai bị đóng cặn và bề mặt kệ", "Xếp các món dùng hàng ngày ra phía trước theo đúng trình tự sử dụng"],
    m: 15, df: "De", tg: ["ca-nhan", "ngan-nap"]
  },
  {
    t: "Thực hiện thử thách không phán xét bất kỳ ai trong suốt 24 giờ",
    d: "Khi thấy hành vi khó hiểu của người lạ hay đồng nghiệp, giữ tâm tò mò thay vì chỉ trích.",
    w: "Giải phóng tâm trí khỏi năng lượng tiêu cực và phát triển sự bao dung sâu sắc.",
    s: ["Nhận ra ngay giây phút đầu óc chuẩn bị dán nhãn chê bai ai đó", "Tự nhắc: 'Mỗi người đều đang chiến đấu với một vấn đề mình không biết'", "Thay câu bình phẩm bằng sự im lặng hoặc lời động viên"],
    m: 60, df: "HuyenThoai", tg: ["tam-tri", "bao-dung"]
  },
  {
    t: "Cập nhật hồ sơ năng lực (CV/Portfolio) với thành tựu mới nhất",
    d: "Bổ sung các kỹ năng, dự án vừa làm trong 6 tháng qua vào bản hồ sơ cá nhân.",
    w: "Giúp bạn nhận rõ giá trị bản thân và luôn sẵn sàng đón nhận cơ hội lớn bất ngờ.",
    s: ["Mở lại bản CV hoặc trang LinkedIn hiện tại", "Liệt kê những đầu việc và số liệu kết quả mới đạt được", "Chỉnh sửa gọn gàng lỗi trình bày và lưu bản PDF mới nhất"],
    m: 30, df: "Kho", tg: ["su-nghiep", "chuan-bi"]
  },
  {
    t: "Làm sạch bàn ăn và khu vực pha chế cà phê hoặc trà tại nhà",
    d: "Rửa sạch ấm pha, khay đựng cốc và sắp xếp lại hộp trà, cà phê gọn gàng.",
    w: "Tạo một góc thư giãn tinh tế tại nhà giúp bạn trân trọng từng khoảnh khắc nghỉ ngơi.",
    s: ["Rửa sạch ấm, phin, ly tách và để ráo nước", "Lau sạch bề mặt khay đựng và bình giữ nhiệt", "Sắp xếp các loại trà, cà phê ngay ngắn dễ lấy"],
    m: 15, df: "De", tg: ["nha-bep", "thu-gian"]
  },
  {
    t: "Dọn dẹp toàn bộ file rác và gỡ bỏ ứng dụng nặng không dùng trên máy tính",
    d: "Giải phóng bộ nhớ ổ cứng và tối ưu các chương trình tự khởi động làm chậm máy.",
    w: "Giữ công cụ kiếm cơm chạy mượt mà và tránh treo máy giữa lúc họp quan trọng.",
    s: ["Mở danh sách phần mềm đã cài và gỡ các app quá 3 tháng không bật", "Tắt các app không cần thiết chạy ngầm lúc khởi động máy", "Dọn sạch Thùng rác và khởi động lại máy kiểm tra tốc độ"],
    m: 30, df: "Vua", tg: ["may-tinh", "hieu-suat"]
  },
  {
    t: "Thực hành hoàn tất trọn vẹn việc giặt, phơi và gấp cất quần áo trong cùng ngày",
    d: "Không để đống quần áo khô chất thành núi trên ghế chờ nhiều ngày mới gấp.",
    w: "Đóng vòng lặp công việc gia đình gọn gàng, giữ phòng ngủ luôn thoáng đãng.",
    s: ["Giặt và phơi đồ từ sớm hoặc ngay khi xong mẻ giặt", "Thu đồ khi vừa khô và mang thẳng ra ghế gấp ngay", "Cất toàn bộ vào tủ trước khi kết thúc buổi tối"],
    m: 30, df: "Vua", tg: ["nha-cua", "dut-diem"]
  },
  {
    t: "Xác định và cắt bỏ 1 thói quen tiêu tốn thời gian vô ích nhất tuần qua",
    d: "Chỉ mặt đặt tên hoạt động 'đốt giờ' lớn nhất và thiết lập rào cản ngăn nó ngay.",
    w: "Mỗi thói quen xấu bỏ được tương đương tặng thêm cho mình hàng trăm giờ sống chất lượng mỗi năm.",
    s: ["Xem thống kê Thời gian sử dụng màn hình trên điện thoại", "Tìm ứng dụng hoặc thói quen chiếm nhiều giờ nhưng giá trị bằng 0", "Đặt giới hạn chặt hoặc thay thế nó bằng hoạt động tích cực cố định"],
    m: 15, df: "Vua", tg: ["tu-nhan-thuc", "cai-thien"]
  },
  {
    t: "Chuẩn bị sẵn một bộ đồ sơ cứu hoặc túi tiện ích nhỏ bỏ trong cốp xe/ba lô",
    d: "Gom băng cá nhân, khăn giấy, dây sạc dự phòng và thuốc đau đầu vào một túi nhỏ.",
    w: "Luôn chủ động và thậm chí có thể giúp đỡ kịp thời người xung quanh khi cần.",
    s: ["Chọn một túi vải hoặc túi zip nhỏ gọn", "Bỏ vào băng cá nhân, khăn ướt, dầu gió, kim băng, kẹo gừng", "Đặt cố định vào ngăn riêng trong ba lô đi làm hàng ngày"],
    m: 15, df: "De", tg: ["chuan-bi", "an-toan"]
  },
  {
    t: "Tổng kết tài sản số và các đầu mối công việc cuối ngày trước khi rời bàn",
    d: "Dành 5 phút cuối giờ làm để đóng lại sổ sách, ghi chú điểm dừng để sáng mai bắt nhịp ngay.",
    w: "Giúp bạn hoàn toàn tách rời khỏi lo âu công việc khi về nhà với gia đình.",
    s: ["Lưu toàn bộ tài liệu đang mở và dọn cốc nước trên bàn", "Viết lại đúng câu: 'Sáng mai việc đầu tiên cần làm là...'", "Tắt máy tính dứt khoát và bước ra khỏi không gian làm việc"],
    m: 5, df: "De", tg: ["ket-thuc-ngay", "can-bang"]
  }
]);
